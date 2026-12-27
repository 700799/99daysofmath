import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { findExpressions, svgScripts, withScripts } from '../src/components/MathProse';
import { LESSON_SLIDES } from '../src/data/lessonSlides';

const found = (t: string) => findExpressions(t).map((s) => t.slice(s.start, s.end));
const html = (t: string) => renderToStaticMarkup(<>{withScripts(t)}</>);

describe('an expression in a sentence is marked whole', () => {
  it.each([
    ['So log₂ 8 = 3, because 2³ = 8.', ['log₂ 8 = 3', '2³ = 8']],
    ['every point of y = 2^x gives the graph of y = log₂ x.', ['y = 2^x', 'y = log₂ x']],
    ['P(A and B) = P(A) · P(B | A) when A comes first.', ['P(A and B) = P(A) · P(B | A)']],
    ['The shape is y = a · b^x, where b is positive.', ['y = a · b^x']],
    ['It is a 5 cm × 3 cm = 15 cm² tile.', ['5 cm × 3 cm = 15 cm²']],
    ['2 sin A cos A = sin 2A for any A.', ['2 sin A cos A = sin 2A']],
    ['Then |x − 3| = 5.', ['|x − 3| = 5']],
    ['Here 3/4 of 8 = 6.', ['3/4 of 8 = 6']],
    ['(so x = 3)', ['x = 3']],
  ])('%s', (text, want) => expect(found(text)).toEqual(want));

  it.each(['The muffin = total', 'half of 8 = 4', 'step-by-step', 'The x-axis at (1, 0)', 'but −2 and 3'])('leaves "%s" alone', (t) =>
    expect(found(t)).toEqual([]),
  );
});

describe('exponents and subscripts are set, not spelled', () => {
  it('turns carets and underscores into real ones', () => {
    expect(html('b^(m+n) and 2^x')).toBe('b<sup>m+n</sup> and 2<sup>x</sup>');
    expect(html('log_b x')).toBe('log<sub>b</sub> x');
    expect(html('e^(x²)')).toBe('e<sup>x²</sup>');
  });
  it('keeps the caret when the student is told to type it', () => {
    expect(html('Type ^ before the exponent, like 2^5.')).toBe('Type ^ before the exponent, like 2^5.');
  });
  it('raises them inside a drawing too', () => {
    expect(svgScripts('<text x="1">y = 2^x</text>')).toMatch(/y = 2<tspan dy="-0.5em"[^>]*>x<\/tspan>/);
    expect(svgScripts('<path d="M1_2"/>')).toBe('<path d="M1_2"/>');
  });
  it('leaves no raw caret in any slide', () => {
    const bad: string[] = [];
    for (const [k, deck] of Object.entries(LESSON_SLIDES))
      deck.forEach((s, i) => {
        for (const t of [s.head, s.body, s.why ?? '', s.alt?.text ?? '']) if (/\^/.test(html(t))) bad.push(`${k}#${i}: ${t}`);
        if (s.art && /\^/.test(svgScripts(s.art.svg).replace(/<[^>]+>/g, ''))) bad.push(`${k}#${i} drawing`);
      });
    expect(bad).toEqual([]);
  });
});
