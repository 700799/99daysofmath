import { Fragment, type ReactNode } from 'react';

/**
 * Mathematics inside ordinary sentences.
 *
 * Lesson prose is plain text: "So log₂ 8 = 3, because 2³ = 8" or "b^(m+n)".
 * Two things make that readable. Exponents and subscripts written as code
 * (b^x, log_b x) are set as real ones, and a whole expression is marked as one
 * chip. Half an expression in a chip ("log₂ [8 = 3]") reads worse than none,
 * so the expression is found by walking the words, not by a pattern.
 */

// ── exponents and subscripts ────────────────────────────────────────────────

const SCRIPT = /\^\(((?:[^()]|\([^()]*\))*)\)|\^([−-]?(?:\d+(?:\.\d+)?|[A-Za-z]))|(?<=[A-Za-zα-ωΑ-Ω₀\u0302\u0304])_\(([^()]*)\)|(?<=[A-Za-zα-ωΑ-Ω₀\u0302\u0304])_([A-Za-z]|\d+)(?![A-Za-z])/g;
/** "Type x^7 as x^7": there the caret is what the student has to press. */
const TYPED = /\b(?:type|typed|typing|keyboard|caret)\b/i;

const MARKED = /[A-Za-z][\u0302\u0304\u0305]/;

/** "b^(m+n)" and "log_b x" with a true superscript and subscript. */
export function withScripts(text: string, key = 's'): ReactNode[] {
  if (MARKED.test(text)) {
    // x̄ and p̂: letter and mark must come from one font, or the bar lands beside it.
    return text.split(/([A-Za-z][\u0302\u0304\u0305])/).flatMap((t, i): ReactNode[] => (i % 2 ? [<span key={`${key}-m${i}`} className="marked">{t}</span>] : t ? withScripts(t, `${key}-m${i}`) : []));
  }
  if (!/[\^_]/.test(text) || TYPED.test(text)) return [text];
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(SCRIPT)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const up = m[1] ?? m[2];
    const inner = up ?? m[3] ?? m[4];
    const k = `${key}-${m.index}`;
    out.push(up !== undefined ? <sup key={k}>{withScripts(inner, k)}</sup> : <sub key={k}>{inner}</sub>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The same for a label inside a drawing, where <sup> does not exist. */
export function svgScripts(svg: string): string {
  return labelsOnTop(svg).replace(/>([^<>]*[\^_][^<>]*)</g, (whole, label: string) => {
    if (TYPED.test(label)) return whole;
    const body = label.replace(SCRIPT, (_m, a?: string, b?: string, c?: string, d?: string) => {
      const up = a ?? b;
      const [shift, back] = up !== undefined ? ['-0.5em', '0.36em'] : ['0.28em', '-0.2em'];
      return `<tspan dy="${shift}" font-size="0.72em">${up ?? c ?? d}</tspan><tspan dy="${back}">\u200b</tspan>`;
    });
    return `>${body}<`;
  });
}

// ── whole expressions ───────────────────────────────────────────────────────

const OPERATOR = /^[+−×÷=<>≤≥≠±·≈/]$/;
const NAMES = /^(?:arc)?(?:sin|cos|tan|sec|csc|cot|log|ln|exp|lim|max|min)(?:⁻¹|[²³]|[₀-₉ₐ-ₜ]+|_[A-Za-z0-9]+)?$/;
const UNITS = new Set(['cm', 'mm', 'km', 'm', 'ft', 'mi', 'kg', 'g', 'L', 'mL', 'cm²', 'cm³', 'm²', 'm³', 'ft²', 'ft³']);
/** Short English words that look like variables. "a" and "I" count only beside an operator. */
const ENGLISH = new Set(['of', 'at', 'to', 'in', 'on', 'is', 'as', 'by', 'or', 'an', 'so', 'if', 'up', 'no', 'be', 'do', 'it', 'we', 'he', 'me', 'my', 'us', 'am', 'go', 'vs']);

type Kind = 'dx' | 'op' | 'name' | 'unit' | 'operand' | 'article' | 'word';

function kindOf(token: string): Kind {
  if (OPERATOR.test(token)) return 'op';
  if (/^d[a-z][)\]]*$/.test(token) && token.slice(0, 2) !== 'do') return 'dx';
  const t = token.replace(/^[−([|]+/, '').replace(/[)\]|]+$/, '');
  if (NAMES.test(t) || /^∫[₀-₉⁰¹²³⁴-⁹ₐᵇ⁻₋]*$/.test(t)) return 'name';
  if (t === 'a' || t === 'A' || t === 'I') return 'article';
  if (UNITS.has(t)) return 'unit';
  if (t === 'IQR' || /^P\([a-z]+$/.test(token)) return 'operand'; // "P(not A)"
  if (!t) return 'operand'; // a lone bracket or bar
  // dy/dx, f′, x̄, ŷ, p̂₁, nCr: names of one letter with a mark on it.
  if (/^(?:d\d?[a-zA-Z]\/d[a-z]²?|[A-Za-z]{1,2}[′″]?[A-Za-z]?[′″]?(?:\([^)]*\))?|[A-Za-z][\u0300-\u036f][₀-ₜ]*|[ŷŝâ]|[a-zA-Z0-9]C[a-zA-Z0-9]|[a-z\d]!)$/u.test(t) && /[′″\u0300-\u036f/ŷŝâ!]|^.C.$/.test(t)) return 'operand';
  // Any run of three or more letters that is not a function name is a word.
  const letters = t.replace(/(?:arc)?(?:sin|cos|tan|sec|csc|cot|log|ln|exp)(?=[⁻₀-₉(_√²³]|\b)/g, '').replace(/sqrt|IQR/g, '');
  if (/[A-Za-z]{3,}/.test(letters)) return 'word';
  if (/^[A-Za-z]{1,2}$/.test(t)) return ENGLISH.has(t.toLowerCase()) ? 'word' : 'operand';
  if (/^[−-]?[$]?[\d.,/%°½⅓¼¾⅔⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚]+$/.test(t)) return 'operand';
  if (/[A-Za-z]-[A-Za-z]/.test(t)) return 'word'; // x-axis, three-step
  return /[\d²³⁰-⁹ⁿˣᵗ₀-₉√πθλμσΔ^_|()+−×÷=<>≤≥]/.test(t) ? 'operand' : 'word';
}

const depth = (s: string) => (s.match(/[([]/g)?.length ?? 0) - (s.match(/[)\]]/g)?.length ?? 0);

export interface Span { start: number; end: number }

/** Where the expressions are in a sentence. */
export function findExpressions(text: string): Span[] {
  const tokens = [...text.matchAll(/\S+/g)].map((m) => {
    const raw = m[0];
    // "5!", "n!" and "(n − r)!" are factorials, not excitement.
    const factorial = /(?:^|[(/])(?:\d+|[a-z])!$|\)!$/.test(raw);
    const stop = factorial ? '' : /[.,;:?!”"’']+$/.exec(raw)?.[0] ?? '';
    const body = raw.slice(0, raw.length - stop.length);
    return { start: m.index, end: m.index + body.length, body, stop: stop.length > 0, kind: kindOf(body) };
  });
  const spans: Span[] = [];
  let i = 0;
  while (i < tokens.length) {
    // An expression opens on an operand or a function name.
    const opens = (t: (typeof tokens)[number]) => t.kind === 'operand' || t.kind === 'name' || t.kind === 'dx';
    // "m − 2 = 0": with no number before it, m is a letter and not meters.
    const first = tokens[i];
    const next = tokens[i + 1];
    if (!(opens(first) || ((first.kind === 'article' || first.kind === 'unit') && !first.stop && next?.kind === 'op' && next.body !== '/'))) {
      i++;
      continue;
    }
    let end = i; // last token that may close the expression
    const glued = /[A-Za-z\d)²³½¼¾][=+−×÷<>≤≥][A-Za-z\d(√−]/.test(first.body) ? 1 : 0;
    let open = depth(first.body);
    let j = i;
    while (!tokens[j].stop || open > 0) {
      const cur = tokens[j];
      const n = tokens[j + 1];
      if (!n) break;
      // Inside "P(A and B)" anything goes until the bracket shuts.
      const inside = open > 0 && j - i < 14;
      // "3/4 of 8 = 6" is one statement; "[8 = 6]" on its own would be false.
      const ofLink =
        (n.body === 'of' && !cur.stop && /[\d%½⅓¼¾⅔⅛⅕]$/.test(cur.body) && tokens[j + 2]?.kind === 'operand') ||
        (cur.body === 'of' && n.kind === 'operand');
      // "∫ 2x dx" and "du = 2x dx": the dx belongs to what it follows or precedes.
      const differential = (n.kind === 'dx' && (cur.kind !== 'word' || cur.body === '=')) || (cur.kind === 'dx' && n.kind === 'op');
      // "4 sin(x)": a number times a function.
      const times = cur.kind === 'operand' && /^(?:sin|cos|tan|sec|csc|cot|log|ln)[²³]?\(/.test(n.body);
      const ok = inside || ofLink || differential || times
        ? true
        : cur.kind === 'op'
          ? n.kind === 'operand' || n.kind === 'name' || n.kind === 'article' || /^[([√]/.test(n.body)
          : n.kind === 'op'
            ? true
            : cur.kind === 'name'
              ? n.kind === 'operand' || n.kind === 'name' || (n.kind === 'article' && /^[aA]$/.test(n.body))
              : n.kind === 'name'
                ? cur.kind === 'operand' || cur.kind === 'article'
                : n.kind === 'unit' && /\d$/.test(cur.body);
      if (!ok) break;
      j++;
      open += depth(n.body);
      if (n.kind !== 'op' && open <= 0 && n.body !== 'of') end = j;
    }
    const ops = tokens.slice(i, end + 1).filter((t) => t.kind === 'op').length + (end === i ? glued : 0);
    // "half of 8 = 4": the words before it are part of the statement.
    // So is "total ÷ 5 = 8". A plain "slope = 3 ÷ 4" is fine without its word.
    const before = i > 0 && !tokens[i - 1].stop ? tokens[i - 1].body : '';
    const leftOut = (before === 'of' && /^\d/.test(tokens[i].body)) || /^[+−×÷·/<>]$/.test(before);
    const lopsided = depth(text.slice(tokens[i].start, tokens[end].end)) > 0 && !/^[([]/.test(tokens[i].body);
    if (ops > 0 && !leftOut && !lopsided) {
      let { start } = tokens[i];
      let stopAt = tokens[end].end;
      // "(so x = 3)" lends its closing bracket to the sentence, not the sum.
      while (depth(text.slice(start, stopAt)) < 0 && /[)\]]$/.test(text.slice(start, stopAt))) stopAt--;
      while (depth(text.slice(start, stopAt)) > 0 && /^[([]/.test(text.slice(start, stopAt))) start++;
      spans.push({ start, end: stopAt });
      i = end + 1;
    } else i = ops > 0 ? end + 1 : i + 1;
  }
  return spans;
}

/** A sentence with its expressions marked and its exponents set properly. */
export function mathProse(text: string, key = 'm'): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const s of findExpressions(text)) {
    if (s.start > last) out.push(<Fragment key={`${key}-t${last}`}>{withScripts(text.slice(last, s.start), `${key}-${last}`)}</Fragment>);
    const body = text.slice(s.start, s.end);
    out.push(
      <span key={`${key}-e${s.start}`} className={body.length > 26 ? 'eq eq-wrap' : 'eq'}>
        {withScripts(body, `${key}-e${s.start}`)}
      </span>,
    );
    last = s.end;
  }
  if (last < text.length) out.push(<Fragment key={`${key}-t${last}`}>{withScripts(text.slice(last), `${key}-${last}`)}</Fragment>);
  return out;
}

/**
 * Paint labels after the lines, so their outline lifts them clear of a curve.
 * Faded labels stay put: those are crossed out on purpose.
 */
function labelsOnTop(svg: string): string {
  let depth = 0;
  let labels = '';
  const body = svg.replace(/<g\b[^>]*[^/]>|<g>|<\/g>|<text\b[^>]*>[\s\S]*?<\/text>/g, (tag) => {
    if (tag.startsWith('</g')) depth--;
    else if (tag.startsWith('<g')) depth++;
    else if (depth === 0 && !/opacity="0?\.[0-5]\d*"/.test(tag.slice(0, tag.indexOf('>')))) {
      labels += tag;
      return '';
    }
    return tag;
  });
  return labels && /<\/svg>\s*$/.test(body) ? body.replace(/<\/svg>\s*$/, () => `${labels}</svg>`) : svg;
}

/** Keep a short expression on one line: "x =" must not end a line without its value. */
function unbroken(raw: string): string {
  // A point stays whole too: "(h, k)", "(−1, 1)".
  const text = raw.replace(/\(([^\s(),]{1,6}), ([^\s(),]{1,6})\)/g, '($1,\u00a0$2)');
  let out = '';
  let last = 0;
  for (const s of findExpressions(text)) {
    const body = text.slice(s.start, s.end);
    out += text.slice(last, s.start) + (body.length <= 22 ? body.replace(/ /g, '\u00a0') : body);
    last = s.end;
  }
  return out + text.slice(last);
}

/** Plain lesson text whose exponents and subscripts should look like it. */
export function Scripts({ text }: { text: string }) {
  return <>{withScripts(unbroken(text))}</>;
}
