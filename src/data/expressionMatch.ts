// Decides whether two typed answers are the same expression written in a
// different order or notation: 9 + 5x and 5x + 9, (x+3)(x+2) and (x+2)(x+3),
// x² and x^2, 4 < x and x > 4.
//
// It deliberately does NOT expand, factor or collect terms. 2(x+3) and 2x+6
// are equal in value but are different answers to "Expand" and "Factor", and
// 2x+3x is not an acceptable answer to "Simplify".

const FUNCTIONS = ['sqrt', 'sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'log', 'ln'];
const CONSTANTS = ['theta', 'pi'];
const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

function tidy(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[−–]/g, '-')
    .replace(/[×·⋅*]|\\cdot|\\times/g, '*')
    .replace(/÷/g, '/')
    .replace(/≤|\\leq?(?![a-z])/g, '<=')
    .replace(/≥|\\geq?(?![a-z])/g, '>=')
    .replace(/π|\\pi/g, 'pi')
    .replace(/θ|\\theta/g, 'theta')
    .replace(/√|\\sqrt/g, 'sqrt')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (s) => '^' + [...s].map((c) => SUPERSCRIPTS.indexOf(c)).join(''))
    .replace(/[{[]/g, '(')
    .replace(/[}\]]/g, ')')
    .replace(/\s+/g, '');
}

function tokenize(s: string): string[] | null {
  const tokens: string[] = [];
  let i = 0;
  while (i < s.length) {
    const number = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (number) {
      tokens.push(String(Number(number[0])));
      i += number[0].length;
      continue;
    }
    const name = [...FUNCTIONS, ...CONSTANTS].find((n) => s.startsWith(n, i));
    if (name) {
      tokens.push(name);
      i += name.length;
      continue;
    }
    if (!/[a-z+\-*/^()]/.test(s[i])) return null;
    tokens.push(s[i]);
    i += 1;
  }
  return tokens;
}

/** An order-free text form of one side of an equation, or null if unreadable. */
function canonicalSide(s: string): string | null {
  const tokens = tokenize(s);
  if (!tokens || tokens.length === 0) return null;
  let pos = 0;
  const peek = () => tokens[pos];
  const fail = () => {
    throw new Error('unreadable');
  };

  function sum(): string {
    const terms: string[] = [];
    let sign = 1;
    if (peek() === '-' || peek() === '+') sign = tokens![pos++] === '-' ? -1 : 1;
    for (;;) {
      const t = product();
      terms.push((sign * t.sign < 0 ? '-' : '+') + t.text);
      if (peek() !== '+' && peek() !== '-') break;
      sign = tokens![pos++] === '-' ? -1 : 1;
    }
    if (terms.length === 1 && terms[0][0] === '+') return terms[0].slice(1);
    return `(${terms.sort().join('')})`;
  }

  function product(): { sign: number; text: string } {
    const factors: string[] = [];
    let sign = 1;
    let divide = false;
    for (;;) {
      if (peek() === '-') {
        pos++;
        sign = -sign;
        continue;
      }
      const f = power();
      factors.push(divide ? `/${f}` : f);
      const next = peek();
      if (next === '*' || next === '/') {
        divide = next === '/';
        pos++;
      } else if (next === undefined || next === '+' || next === '-' || next === ')' || next === '^') {
        break;
      } else {
        divide = false; // written side by side: multiply
      }
    }
    // A factor of 1 says nothing: 1x is x.
    const kept = factors.filter((f) => f !== '1' && f !== '/1');
    return { sign, text: kept.length ? kept.sort().join('*') : '1' };
  }

  function power(): string {
    const base = atom();
    if (peek() !== '^') return base;
    pos++;
    let negative = false;
    if (peek() === '-') {
      pos++;
      negative = true;
    }
    const exponent = power();
    return `${base}^${negative ? '-' : ''}${exponent}`;
  }

  function atom(): string {
    const t = tokens![pos++];
    if (t === undefined) return fail();
    if (t === '(') {
      const inner = sum();
      if (tokens![pos++] !== ')') return fail();
      return inner;
    }
    if (FUNCTIONS.includes(t)) return `${t}[${atom()}]`;
    if (/^[\d.]+$/.test(t) || /^[a-z]+$/.test(t)) return t;
    return fail();
  }

  try {
    const out = sum();
    return pos === tokens.length ? out : null;
  } catch {
    return null;
  }
}

/** Canonical text for an expression, equation or inequality; null if it is not one. */
export function canonicalExpression(input: string): string | null {
  if (/\d\s+[\d.]/.test(input)) return null; // a mixed number, not a product
  const s = tidy(input);
  // Words ("mean", "SAS", "converse") are not products of letters.
  const letters = s.replace(new RegExp([...FUNCTIONS, ...CONSTANTS].join('|'), 'g'), ' ');
  if (/[a-z]{3,}/.test(letters) || !/[\d+\-*/^=<>(]|sqrt|pi|theta/.test(s)) return null;

  const relation = /^([^<>=]+)(<=|>=|=|<|>)([^<>=]+)$/.exec(s);
  if (!relation) return /[<>=]/.test(s) ? null : canonicalSide(s);
  const left = canonicalSide(relation[1]);
  const right = canonicalSide(relation[3]);
  if (left === null || right === null) return null;
  const op = relation[2];
  if (op === '=') return [left, right].sort().join('=');
  // 4 < x and x > 4 say the same thing: always write the smaller side first.
  return op[0] === '>' ? `${right}<${op.slice(1)}${left}` : `${left}<${op.slice(1)}${right}`;
}

export function sameExpression(a: string, b: string): boolean {
  const ca = canonicalExpression(a);
  return ca !== null && ca === canonicalExpression(b);
}
