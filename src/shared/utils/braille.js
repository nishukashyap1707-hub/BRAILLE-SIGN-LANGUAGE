// All demo data lives here (plain JS objects). Replace emoji with an `img` URL later.
export const BRAILLE_MAP = {
  a: '1',
  b: '12',
  c: '14',
  d: '145',
  e: '15',
  f: '124',
  g: '1245',
  h: '125',
  i: '24',
  j: '245',
  k: '13',
  l: '123',
  m: '134',
  n: '1345',
  o: '135',
  p: '1234',
  q: '12345',
  r: '1235',
  s: '234',
  t: '2345',
  u: '136',
  v: '1236',
  w: '2456',
  x: '1346',
  y: '13456',
  z: '1356',
  '.': '256',
  ',': '2',
  '?': '236',
  '!': '235',
  ';': '23',
  ':': '25',
  "'": '3',
  '-': '36',
};

export const cell = (d) =>
  String.fromCharCode(0x2800 + [...d].reduce((s, x) => s + (1 << (x - 1)), 0));

export const NUM = cell('3456');

const R = {};

Object.keys(BRAILLE_MAP).forEach((k) => (R[cell(BRAILLE_MAP[k])] = k));

export const toBraille = (t) => {
  let o = '',
    num = false;
  for (const ch of t.toLowerCase()) {
    if (ch === ' ') {
      o += ' ';
      num = false;
    } else if (/\d/.test(ch)) {
      if (!num) {
        o += NUM;
        num = true;
      }
      o += cell(BRAILLE_MAP['abcdefghij'['1234567890'.indexOf(ch)]]);
    } else {
      num = false;
      o += BRAILLE_MAP[ch] ? cell(BRAILLE_MAP[ch]) : cell('123456');
    }
  }
  return o;
};

export const fromBraille = (s) => {
  let o = '',
    num = false;
  for (const c of s) {
    if (c === ' ' || c === '\n') {
      o += c;
      num = false;
    } else if (c === NUM) num = true;
    else if (R[c]) {
      const k = R[c];
      if (num && /[a-j]/.test(k)) o += '1234567890'['abcdefghij'.indexOf(k)];
      else {
        num = false;
        o += k;
      }
    } else
      throw new Error('Unknown Braille symbol "' + c + '". Use Unicode Braille characters (⠁⠃⠉…).');
  }
  return o;
};
