/**
 * Render every lesson's video from its slide deck.
 *
 * The lesson videos used to be Manim clips with a cartoon mascot and long
 * stretches of plain text on black. Each lesson already has a slide deck with
 * drawings, typeset formulas, worked steps and a "why it works" box, so the
 * video is built from that: one thing per screen, large enough to read on a
 * phone, with worked steps revealed one at a time.
 *
 * LOCAL build tool (needs Chromium + ffmpeg and a built app for its CSS):
 *   npm run build
 *   npx tsx scripts/render-slide-videos.tsx 6.RP-3            # one lesson
 *   npx tsx scripts/render-slide-videos.tsx 6.RP-3 CALC-1     # several
 *   npx tsx scripts/render-slide-videos.tsx 6.RP-3 --preview /tmp/p  # stills only
 *   npx tsx scripts/render-slide-videos.tsx --all             # every lesson
 *   npx tsx scripts/render-slide-videos.tsx --all --shard 0/4 # one of 4 workers
 *
 * Output: public/videos/lessons/<key>-lesson.mp4 (1280×720, 10 fps stills, no audio)
 * and src/data/lessonVideoKeys.json, the list of lessons that have one.
 */
import { chromium } from 'playwright-core';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LESSON_SLIDES } from '../src/data/lessonSlides';
import type { LessonSlide } from '../src/data/lessonSlides/types';
import { LESSONS } from '../src/data/lessons';
import { domainCourseName, type Domain } from '../src/types/problem';
import { Scripts } from '../src/components/MathProse';
import { ArtView, CompareView, FormulaView, RichText, StepsView, TableView } from '../src/components/SlideBlocks';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'videos', 'lessons');
const KEYS_FILE = path.join(ROOT, 'src', 'data', 'lessonVideoKeys.json');
const CHROME = process.env.PW_CHROME || '/opt/pw-browsers/chromium';
/** `--preview DIR` saves each screen as a picture and skips the video. */
const PREVIEW = process.argv.includes('--preview') ? process.argv[process.argv.indexOf('--preview') + 1] : '';
const W = 1280;
const H = 720;

// ── which slides make the video ─────────────────────────────────────────────
// A deck runs 12–22 slides; read aloud at a child's pace that is ten minutes,
// and the player does not let anyone skip ahead. The video keeps the spine of
// the lesson (the goal, the key ideas, two worked examples, one trap, the
// summary), preferring the slides that carry a drawing.

const visual = (s: LessonSlide) => (s.art ? 3 : 0) + (s.formula ? 2 : 0) + (s.compare ? 2 : 0) + (s.table ? 2 : 0);

export function pickSlides(deck: LessonSlide[]): LessonSlide[] {
  const keep = new Set<LessonSlide>();
  const of = (k: LessonSlide['kind']) => deck.filter((s) => s.kind === k);
  of('objective').slice(0, 1).forEach((s) => keep.add(s));
  of('concept').slice(0, 5).forEach((s) => keep.add(s));
  // "Another way" reworks an earlier example; without that one it makes no sense.
  const ex = of('example').filter((s) => !/^another way/i.test(s.head));
  // The first example is the plain case; then the one with the most to look at.
  if (ex.length) keep.add(ex[0]);
  const second = ex.slice(1).sort((a, b) => visual(b) - visual(a) || ex.indexOf(a) - ex.indexOf(b))[0];
  if (second) keep.add(second);
  const trap = of('trap').sort((a, b) => visual(b) - visual(a))[0];
  if (trap) keep.add(trap);
  of('summary').slice(0, 1).forEach((s) => keep.add(s));
  return deck.filter((s) => keep.has(s));
}

// ── scenes and timing ───────────────────────────────────────────────────────
// A slide holds a drawing, a formula, symbol notes and a reason. Shown at once
// they shrink until nobody can read them on a phone, so each gets its own
// screen: first the idea with its drawing, then the formula, then the reason.
// Text stays up for about 230 words a minute, a comfortable pace for a student.

type Block = 'art' | 'formula' | 'compare' | 'table';
type Scene = { type: 'main'; block?: Block } | { type: 'block'; block: Block } | { type: 'steps' } | { type: 'why' };

function scenesOf(s: LessonSlide): Scene[] {
  const blocks = (['art', 'formula', 'compare', 'table'] as const).filter((b) => s[b]);
  const out: Scene[] = [{ type: 'main', block: blocks[0] }];
  // The opening slide only says where the lesson is going.
  if (s.kind === 'objective') return out;
  for (const block of blocks.slice(1)) out.push({ type: 'block', block });
  if (s.steps) out.push({ type: 'steps' });
  if (s.why) out.push({ type: 'why' });
  return out;
}

const words = (s: string) => s.replace(/\$[^$]*\$/g, ' x ').split(/\s+/).filter(Boolean).length;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const PER_WORD = 0.26;
const T_TITLE = 3.5;
const T_END = 3.5;
const T_ANSWER = 4;

function blockWords(s: LessonSlide, b?: Block): number {
  if (b === 'art') return words(s.art?.caption ?? '') + 6;
  if (b === 'formula') return words(s.formula?.note ?? '') + (s.formula?.parts ?? []).reduce((n, p) => n + 1 + words(p.means), 0) + 6;
  if (b === 'compare') return words(s.compare?.note ?? '') + (s.compare?.cols ?? []).reduce((n, c) => n + words(c.title) + 3 + c.lines.reduce((m, l) => m + words(l), 0), 0);
  if (b === 'table') return words(s.table?.note ?? '') + (s.table?.rows.length ?? 0) * 3 + 4;
  return 0;
}

/** Seconds for each thing revealed in a scene, in order. */
function beats(s: LessonSlide, scene: Scene): number[] {
  if (scene.type === 'main') return [clamp(1.5 + (words(s.head + ' ' + s.body) + blockWords(s, scene.block)) * PER_WORD, 5, 26)];
  if (scene.type === 'block') return [clamp(1.5 + blockWords(s, scene.block) * PER_WORD, 5, 20)];
  if (scene.type === 'why') return [clamp(1.5 + words(s.why ?? '') * PER_WORD, 5, 24)];
  const steps = (s.steps?.steps ?? []).map((st) => clamp(1.5 + (words(st.text) + (st.tex ? 4 : 0)) * PER_WORD, 4, 14));
  return s.steps?.answer ? [...steps, T_ANSWER] : steps;
}

/**
 * Where each slide starts, in seconds, on the same clock the renderer uses.
 * The player uses these for its slide markers and previous/next buttons.
 */
export function chaptersFor(key: string): { t: number; kind: string; label: string }[] {
  const picked = pickSlides(LESSON_SLIDES[key]);
  const out = [{ t: 0, kind: 'title', label: 'Start' }];
  let t = T_TITLE;
  for (const s of picked) {
    out.push({ t: Math.round(t * 100) / 100, kind: s.kind, label: s.head });
    for (const scene of scenesOf(s)) for (const d of beats(s, scene)) t += d;
  }
  out.push({ t: Math.round(t * 100) / 100, kind: 'end', label: 'Now you try' });
  return out;
}

function writeChapters(key: string) {
  fs.writeFileSync(path.join(OUT_DIR, `${key}-lesson.chapters.json`), JSON.stringify({ chapters: chaptersFor(key) }) + '\n');
}

// ── the page ────────────────────────────────────────────────────────────────
const KIND: Record<LessonSlide['kind'], { label: string; tone: string }> = {
  objective: { label: 'The goal', tone: 'cyan' },
  concept: { label: 'Key idea', tone: 'cyan' },
  example: { label: 'Worked example', tone: 'lime' },
  protip: { label: 'Pro tip', tone: 'gold' },
  trap: { label: 'Watch out', tone: 'mag' },
  challenge: { label: 'Challenge', tone: 'gold' },
  summary: { label: 'Summary', tone: 'cyan' },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = (el: ReactElement) => renderToStaticMarkup(el);

function blockHtml(s: LessonSlide, b: Block): string {
  if (b === 'art') return `<div class="v-panel v-art">${html(h(ArtView, { art: s.art! }))}</div>`;
  if (b === 'formula') return `<div class="v-panel v-formula">${html(h(FormulaView, { block: s.formula! }))}</div>`;
  if (b === 'compare') return `<div class="v-panel v-compare">${html(h(CompareView, { block: s.compare! }))}</div>`;
  return `<div class="v-panel v-table">${html(h(TableView, { block: s.table! }))}</div>`;
}

/** Fractions at full height: the inline size is too small on a phone. */
const tallTex = (tex: string) => (/\\[td]?frac|\\int|\\sum/.test(tex) ? '\\displaystyle ' + tex.replace(/\\tfrac/g, '\\frac') : tex);
const tall = (b: NonNullable<LessonSlide['steps']>): NonNullable<LessonSlide['steps']> => ({
  ...b,
  steps: b.steps.map((st) => (st.tex ? { ...st, tex: tallTex(st.tex) } : st)),
  ...(b.answer ? { answer: tallTex(b.answer) } : {}),
});

const head = (text: string, tag = 'h2') => `<${tag} class="v-head">${html(h(Scripts, { text }))}</${tag}>`;
const col = (cls: string, inner: string) => `<div class="v-col ${cls}"><div class="v-fit">${inner}</div></div>`;

function sceneHtml(s: LessonSlide, scene: Scene, i: number, n: number, where: string): string {
  const k = KIND[s.kind];
  let main: string;
  if (scene.type === 'main') {
    const text = head(s.head) + `<div class="v-body">${html(h(RichText, { text: s.body }))}</div>`;
    main = scene.block ? col('v-text', text) + col('v-show', blockHtml(s, scene.block)) : col('v-text', text);
  } else if (scene.type === 'block') {
    main = head(s.head, 'h3') + col('v-show', blockHtml(s, scene.block));
  } else if (scene.type === 'steps') {
    const steps = `<div class="v-steps">${html(h(StepsView, { block: tall(s.steps!) }))}</div>`;
    main = head(s.head, 'h3') + `<div class="v-pair">${col('v-text', steps)}${s.art ? col('v-show', blockHtml(s, 'art')) : ''}</div>`;
  } else {
    main = col('v-text', `<div class="v-why"><h2 class="v-head">Why it works</h2>${html(h(RichText, { text: s.why! }))}</div>`);
  }
  const ticks = Array.from({ length: n }, (_, j) => `<i class="${j < i ? 'done' : j === i ? 'on' : ''}"></i>`).join('');
  const layout = scene.type === 'main' ? (scene.block ? `main with-${scene.block}` : 'main solo') : scene.type === 'steps' && s.art ? 'steps with-art' : scene.type;
  return `<section class="vs tone-${scene.type === 'why' ? 'gold' : k.tone} ${layout}" data-scene="${scene.type}" data-id="${esc(s.head)}">
    <header class="v-top"><span class="v-kind">${k.label}</span><span class="v-where">${esc(where)}</span></header>
    <main class="v-main">${main}</main>
    <footer class="v-foot"><span class="v-ticks">${ticks}</span></footer>
  </section>`;
}

function cardHtml(kicker: string, big: string, small: string): string {
  return `<section class="vs tone-cyan card">
    <div class="v-card"><div class="v-card-k">${esc(kicker)}</div><h1>${html(h(Scripts, { text: big }))}</h1><p>${html(h(Scripts, { text: small }))}</p></div>
  </section>`;
}

const VIDEO_CSS = `
:root, .dark {
  /* The app's dark tokens, retuned to the Launch Bay navy so the lesson blocks
     sit on the same deep-space ground as Home. */
  --canvas: 11 16 32; --surface: 18 26 48; --surface-2: 24 34 60;
  --line: 44 62 98; --line-strong: 66 92 140;
  --ink: 232 238 252; --ink-muted: 176 188 216; --ink-dim: 141 154 192;
  --accent: 94 231 255; --accent-hover: 94 231 255; --accent-soft: 20 44 66; --on-accent: 11 16 32;
  --ok: 157 255 138; --ok-soft: 22 48 34; --warn: 255 209 102; --warn-soft: 52 42 20;
  --art-ground: 21 28 44;
  --bad: 255 122 150; --bad-soft: 54 22 34;
}
html, body { margin: 0; height: auto; min-height: 0; background: #05070f; }
* { animation: none !important; transition: none !important; }
/* The drawings draw themselves in with CSS animations that start invisible.
   A still frame needs their finished state. */
.sa-draw { stroke-dashoffset: 0 !important; stroke-dasharray: none !important; }
.sa-fade, .sa-slide, .sa-beat { opacity: 1 !important; transform: none !important; }
body { font-family: 'Inter', 'DejaVu Sans', sans-serif; }
.font-display { font-family: 'Inter Display', 'Inter', sans-serif !important; }
.vs { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #0b1020; color: rgb(var(--ink)); display: none; }
.vs.show { display: block; }
.tone-cyan { --tone: 94 231 255; } .tone-lime { --tone: 157 255 138; } .tone-gold { --tone: 255 209 102; } .tone-mag { --tone: 255 106 213; }

.v-top { position: absolute; left: 36px; right: 36px; top: 20px; height: 40px; display: flex; align-items: center; justify-content: space-between; }
.v-kind { font-size: 22px; font-weight: 800; color: #0b1020; background: rgb(var(--tone)); padding: 5px 16px; border-radius: 999px; line-height: 1.2; }
.v-where { font-size: 20px; font-weight: 600; color: rgb(var(--ink-muted)); }
.v-main { position: absolute; left: 36px; right: 36px; top: 74px; bottom: 34px; display: flex; flex-direction: column; }
.v-pair, .main .v-main { flex: 1; min-height: 0; display: grid; gap: 28px; }
.main .v-main { grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); }
.main.with-art .v-main { grid-template-columns: 420px minmax(0, 1fr); }
.main.solo .v-main, .why .v-main { display: flex; padding: 0 110px; }
.v-pair { grid-template-columns: minmax(0, 1fr); padding: 0 60px; }
.with-art .v-pair { grid-template-columns: minmax(0, 1fr) 560px; padding: 0; }
.v-col { flex: 1; min-width: 0; min-height: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.v-fit { width: 100%; }
.block .v-col { padding: 0 70px; }

.v-head { margin: 0; font-family: 'Inter Display', 'Inter', sans-serif; font-weight: 800; letter-spacing: -.01em; color: #fff; }
h2.v-head { font-size: 42px; line-height: 1.12; margin-bottom: 18px; }
h3.v-head { font-size: 32px; line-height: 1.15; margin-bottom: 10px; }
.main.solo h2.v-head { font-size: 54px; }
.v-body > div > * + *, .v-why > div > * + * { margin-top: 14px !important; }
.v-body p { font-size: 29px !important; line-height: 1.42 !important; color: rgb(var(--ink)) !important; }
.v-body > div > div { font-size: 30px !important; }
.main.solo .v-body p, .v-why p { font-size: 36px !important; line-height: 1.42 !important; color: rgb(var(--ink)) !important; }
.v-why > div > div { font-size: 36px !important; }
.v-why h2.v-head { color: rgb(var(--tone)); }
sup, sub { font-size: .72em; line-height: 0; }

.v-panel > * { margin-top: 0 !important; }
.v-art { border-radius: 14px; background: rgba(255,255,255,.045); padding: 10px 14px 14px; }
.v-art figure > div { max-width: none !important; }
.v-art svg { display: block; width: 100%; height: auto; max-height: 520px; }
.v-art svg text { font-weight: 700; }
/* The drawings' colours, lifted a step so labels stand out on navy. */
.v-art svg text[fill="#8B5CF6"] { fill: #c4b0ff; } .v-art svg text[fill="#0EA5E9"] { fill: #5cc8fb; }
.v-art svg text[fill="#10B981"] { fill: #4ade9f; } .v-art svg text[fill="#F59E0B"] { fill: #ffc04d; } .v-art svg text[fill="#F43F5E"] { fill: #ff8095; }
.v-art figcaption { font-size: 24px !important; line-height: 1.3 !important; margin-top: 4px !important; color: rgb(var(--ink)) !important; }
.steps .v-art figcaption { display: none; }

.v-formula span.absolute { display: none; }
.v-formula .bg-gradient-to-b { padding: 26px 24px !important; }
.v-formula .overflow-x-auto { font-size: 46px !important; overflow: visible !important; }
.v-formula p { font-size: 26px !important; line-height: 1.35 !important; margin-top: 16px !important; padding-top: 14px !important; color: rgb(var(--ink)) !important; }
.v-formula .grid { gap: 12px !important; margin-top: 16px !important; }
.v-formula .grid > div { padding: 12px 18px !important; gap: 18px !important; }
.v-formula .grid > div > span:first-child { font-size: 28px !important; padding: 8px 14px !important; }
.v-formula .grid > div > span:last-child { font-size: 27px !important; line-height: 1.3 !important; }
.main .v-formula .overflow-x-auto { font-size: 36px !important; }
.v-compare .grid { gap: 20px !important; }
.v-compare .grid > div { padding: 20px 22px !important; }
.v-compare .grid > div > div:first-child { font-size: 28px !important; }
.v-compare .overflow-x-auto { font-size: 32px !important; overflow: visible !important; margin-top: 12px !important; }
.v-compare li { font-size: 26px !important; line-height: 1.35 !important; margin-top: 10px !important; }
.v-compare p, .v-table p { font-size: 26px !important; margin-top: 18px !important; color: rgb(var(--ink)) !important; }
.v-table table, .v-table table *:not(sup, sub, .katex *) { font-size: 30px !important; }
.v-table th, .v-table td { padding: 9px 14px !important; }
.v-table th { font-size: 26px !important; }

.v-steps > div { margin-top: 0 !important; }
.v-steps > div > div { margin-top: 0 !important; margin-bottom: 14px !important; padding: 16px 20px !important; gap: 18px !important; border-radius: 14px !important; border-color: transparent !important; background: rgba(255,255,255,.05) !important; }
.v-steps > div > div.now { border-color: rgb(var(--tone)) !important; background: rgb(var(--tone) / .1) !important; }
.v-steps span.rounded-full { height: 40px !important; width: 40px !important; font-size: 23px !important; margin: 0 !important; }
.v-steps .overflow-x-auto { font-size: 33px !important; overflow: visible !important; }
.v-steps .text-\\[14px\\] { font-size: 27px !important; line-height: 1.36 !important; margin-top: 8px !important; }
.steps .v-col { justify-content: flex-start; }
.v-steps > div > div.items-center { flex-direction: column; align-items: flex-start !important; gap: 6px !important; }
.v-steps .uppercase { font-size: 24px !important; }
.v-steps [data-plain-math] { font-size: 36px !important; }
.katex:not(:where(.katex-display .katex)) { background: none !important; box-shadow: none !important; padding: 0 !important; margin: 0 !important; }

.v-foot { position: absolute; left: 36px; right: 36px; bottom: 14px; }
.v-ticks { display: flex; gap: 6px; }
.v-ticks i { flex: 1; height: 5px; border-radius: 3px; background: rgba(255,255,255,.14); }
.v-ticks i.done { background: rgba(255,255,255,.42); }
.v-ticks i.on { background: rgb(var(--tone)); }

.v-card { position: absolute; left: 100px; right: 100px; top: 50%; transform: translateY(-50%); }
.v-card-k { font-size: 28px; font-weight: 700; color: rgb(94 231 255); }
.v-card h1 { margin: 16px 0 18px; font-family: 'Inter Display', 'Inter', sans-serif; font-weight: 800; font-size: 76px; line-height: 1.05; letter-spacing: -.02em; color: #fff; }
.v-card p { margin: 0; font-size: 34px; line-height: 1.4; color: rgb(var(--ink)); max-width: 980px; }
`;

/** The smallest a screen may shrink to fit; below it the content is too dense to read. */
const MIN_ZOOM = 0.8;
/** The smallest text allowed, in video pixels (about 11px on a phone held sideways). */
const MIN_TEXT = 18;

/** Runs in the page: fit columns, reveal steps, and report anything too small. */
const PAGE_JS = `
/* A formula wider than its box: shrink that formula alone, not the whole screen. */
window.__fitTex = (sec) => {
  let worst = 1;
  sec.querySelectorAll('.overflow-x-auto').forEach((box) => {
    if (!box.getClientRects().length || box.querySelector('table')) return;
    box.style.removeProperty('font-size');
    const px = parseFloat(getComputedStyle(box).fontSize);
    const over = () => {
      const r = box.getBoundingClientRect();
      return [...box.querySelectorAll('.katex .base')].some((e) => { const q = e.getBoundingClientRect(); return q.right > r.right + 1 || q.left < r.left - 1; });
    };
    let k = 1;
    while (over() && k > 0.4) { k -= 0.03; box.style.setProperty('font-size', px * k + 'px', 'important'); }
    if (k < 1) worst = Math.min(worst, k * px / 30);
  });
  return worst;
};
window.__fit = (sec) => {
  /* Formulas may go down to 24px (0.8 of 30); smaller than that is reported as too dense. */
  let worst = Math.min(1, window.__fitTex(sec));
  sec.querySelectorAll('.v-col').forEach((col) => {
    const fit = col.querySelector('.v-fit');
    if (!fit) return;
    fit.style.zoom = '1';
    let z = 1;
    const wide = () => [...fit.querySelectorAll('.katex, table, svg')].some((e) => e.getBoundingClientRect().right > col.getBoundingClientRect().right + 1);
    while ((fit.offsetHeight * z > col.clientHeight || wide()) && z > 0.45) { z -= 0.02; fit.style.zoom = String(z); }
    worst = Math.min(worst, z);
  });
  return worst;
};
window.__sections = () => [...document.querySelectorAll('.vs')];
window.__show = (i) => {
  window.__sections().forEach((s, j) => s.classList.toggle('show', i === j));
  const sec = window.__sections()[i];
  return sec.dataset.scene === 'steps' ? 1 : window.__fit(sec);
};
/* Show steps 0..r with the newest marked; the oldest leave when room runs out. */
window.__step = (i, r) => {
  const sec = window.__sections()[i];
  const items = [...sec.querySelectorAll('.v-steps > div > div')];
  items.forEach((el, j) => { el.style.display = j <= r ? '' : 'none'; el.classList.toggle('now', j === r); });
  const col = sec.querySelector('.v-col'), fit = col.querySelector('.v-fit');
  fit.style.zoom = '1';
  for (let j = 0; j < r && fit.offsetHeight > col.clientHeight; j++) items[j].style.display = 'none';
  return window.__fit(sec);
};
/* The smallest text on screen, in video pixels. */
window.__smallest = (i) => {
  let min = 99;
  const sec = window.__sections()[i];
  const w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const el = w.currentNode.parentElement;
    if (!w.currentNode.textContent.replace(/\\u200b/g, '').trim() || !el.getClientRects().length || el.closest('sup, sub, .katex, tspan')) continue;
    // Beside the steps the drawing is only a reminder: it had its own screen first.
    if (sec.dataset.scene === 'steps' && el.closest('svg')) continue;
    const svg = el.closest('svg');
    const scale = svg ? svg.getBoundingClientRect().width / (svg.viewBox.baseVal.width || 400) : 1;
    let z = 1;
    for (let e = el; e; e = e.parentElement) z *= Number(e.style && e.style.zoom) || 1;
    min = Math.min(min, parseFloat(getComputedStyle(el).fontSize) * (svg ? scale : z));
  }
  return Math.round(min * 10) / 10;
};
`;

function findAppCss(): string {
  const dir = path.join(ROOT, 'dist', 'assets');
  const f = fs.existsSync(dir) ? fs.readdirSync(dir).find((x) => x.endsWith('.css')) : undefined;
  if (!f) throw new Error('No built CSS in dist/assets. Run `npm run build` first.');
  // KaTeX fonts are referenced relative to the stylesheet; point them at the build.
  return fs.readFileSync(path.join(dir, f), 'utf8').replace(/url\((["']?)\/?assets\//g, `url($1file://${dir}/`).replace(/url\((["']?)(KaTeX_[^)"']+)/g, `url($1file://${dir}/$2`);
}

interface Shot { file: string; dur: number }

async function renderDeck(browser: Awaited<ReturnType<typeof chromium.launch>>, key: string, appCss: string): Promise<{ seconds: number; bytes: number }> {
  const deck = LESSON_SLIDES[key];
  const [domain, unitStr] = [key.slice(0, key.lastIndexOf('-')), key.slice(key.lastIndexOf('-') + 1)];
  const unit = Number(unitStr);
  const lesson = LESSONS.find((l) => l.domain === domain && l.unit === unit);
  const title = lesson?.title ?? key;
  const course = domainCourseName(domain as Domain);
  const picked = pickSlides(deck);

  const where = `${course} · Unit ${unit}`;
  const scenes = picked.flatMap((s, i) => scenesOf(s).map((scene) => ({ s, scene, i })));
  const sections = [
    cardHtml(where, title, lesson?.objective ?? ''),
    ...scenes.map(({ s, scene, i }) => sceneHtml(s, scene, i, picked.length, where)),
    cardHtml('End of lesson', 'Now you try', 'Practice the problems for this unit while the idea is fresh.'),
  ];
  const doc = `<!doctype html><html class="dark"><head><meta charset="utf-8"><style>${appCss}</style><style>${VIDEO_CSS}</style></head><body>${sections.join('')}<script>${PAGE_JS}</script></body></html>`;

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `slidevid-${key}-`));
  const htmlFile = path.join(tmp, 'deck.html');
  fs.writeFileSync(htmlFile, doc);
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto('file://' + htmlFile);
  await page.evaluate(() => document.fonts.ready);

  const shots: Shot[] = [];
  let n = 0;
  const snap = async (dur: number) => {
    const file = path.join(tmp, `f${String(n++).padStart(5, '0')}.png`);
    await page.screenshot({ path: file, type: 'png', clip: { x: 0, y: 0, width: W, height: H } });
    shots.push({ file, dur });
  };

  const note = async (i: number, zoom: number) => {
    const px = (await page.evaluate(`window.__smallest(${i})`)) as number;
    const sc = scenes[i - 1];
    if (sc && (zoom < MIN_ZOOM || px < MIN_TEXT)) console.log(`DENSE ${key} | ${sc.s.head} | ${sc.scene.type}${'block' in sc.scene && sc.scene.block ? ':' + sc.scene.block : ''} | zoom ${zoom.toFixed(2)} | smallest ${px}px`);
  };
  for (let i = 0; i < sections.length; i++) {
    const zoom = (await page.evaluate(`window.__show(${i})`)) as number;
    const entry = scenes[i - 1];
    if (!entry) {
      await snap(i === 0 ? T_TITLE : T_END);
      continue;
    }
    const times = beats(entry.s, entry.scene);
    if (entry.scene.type !== 'steps') {
      await note(i, zoom);
      await snap(times[0]);
      continue;
    }
    for (let r = 0; r < times.length; r++) {
      await note(i, (await page.evaluate(`window.__step(${i}, ${r})`)) as number);
      await snap(times[r]);
    }
  }
  await page.close();

  if (PREVIEW) {
    // Stills only: every screen of the lesson, to look at before encoding.
    fs.mkdirSync(PREVIEW, { recursive: true });
    shots.forEach((sh, i) => fs.copyFileSync(sh.file, path.join(PREVIEW, `${key}-${String(i).padStart(2, '0')}.png`)));
    fs.rmSync(tmp, { recursive: true, force: true });
    return { seconds: shots.reduce((a, sh) => a + sh.dur, 0), bytes: 0 };
  }

  // ffmpeg concat: the last file is repeated so its duration is honoured.
  const list = shots.map((s) => `file '${s.file}'\nduration ${s.dur.toFixed(3)}`).join('\n') + `\nfile '${shots[shots.length - 1].file}'\n`;
  const listFile = path.join(tmp, 'list.txt');
  fs.writeFileSync(listFile, list);
  const out = path.join(OUT_DIR, `${key}-lesson.mp4`);
  const r = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-vf', 'fps=10,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-tune', 'stillimage', '-g', '50', '-movflags', '+faststart', '-an', out], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${key}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  writeChapters(key);
  return { seconds: shots.reduce((a, s) => a + s.dur, 0), bytes: fs.statSync(out).size };
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes('--all');
  const shardArg = args.includes('--shard') ? args[args.indexOf('--shard') + 1] : '';
  const [shard, shards] = shardArg ? shardArg.split('/').map(Number) : [0, 1];
  let keys = all ? Object.keys(LESSON_SLIDES) : args.filter((a) => !a.startsWith('--') && a !== shardArg && a !== PREVIEW);
  keys = keys.filter((k) => LESSON_SLIDES[k]?.length).filter((_, i) => i % shards === shard);
  if (!keys.length && !args.includes('--chapters-only')) throw new Error('Name one or more lesson keys (e.g. 6.RP-3) or pass --all.');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  if (args.includes('--chapters-only')) {
    // Rewrite the slide markers and the list of lessons with a video, no rendering.
    const have = Object.keys(LESSON_SLIDES).filter((k) => fs.existsSync(path.join(OUT_DIR, `${k}-lesson.mp4`)));
    have.forEach(writeChapters);
    fs.writeFileSync(KEYS_FILE, JSON.stringify(have) + '\n');
    console.log(`chapters + key list written for ${have.length} lessons`);
    return;
  }
  const appCss = findAppCss();
  const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--font-render-hinting=none'] });
  let failed = 0;
  for (const key of keys) {
    try {
      const { seconds, bytes } = await renderDeck(browser, key, appCss);
      console.log(`${key}: ${Math.round(seconds)}s, ${(bytes / 1e6).toFixed(2)} MB`);
    } catch (e) {
      failed++;
      console.error(`FAIL ${key}: ${(e as Error).message}`);
    }
  }
  await browser.close();
  // The app reads this list to know which lessons have a video.
  const have = Object.keys(LESSON_SLIDES).filter((k) => fs.existsSync(path.join(OUT_DIR, `${k}-lesson.mp4`)));
  if (!PREVIEW && (shards === 1 || shard === shards - 1)) fs.writeFileSync(KEYS_FILE, JSON.stringify(have, null, 0) + '\n');
  if (failed) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
