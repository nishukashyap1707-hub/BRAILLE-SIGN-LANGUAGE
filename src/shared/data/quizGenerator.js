import {NUM, cell} from '@/shared/utils/braille.js';
import {SCENARIOS} from '@/shared/data/scenarios.js';
import {SIGNS} from '@/shared/data/signs.js';
import {BRAILLE_MAP} from '@/shared/utils/braille.js';
import {shuffle} from '@/shared/utils/progress.js';

const TF = [
  ['Braille is read by touch.', 1],
  ['Braille cells have 6 dots.', 1],
  ['Sign language is the same in every country.', 0],
  ['You should grab a blind person’s cane to help them.', 0],
  ['Captions help deaf and hard-of-hearing people.', 1],
  ['This website contacts emergency services directly.', 0],
];

const PHR = [
  ['I need ___, please.', 'water', ['water', 'ticket', 'book', 'train']],
  ['Where is the ___?', 'hospital', ['hospital', 'water', 'mother', 'pain']],
  ['Please call an ___.', 'ambulance', ['ambulance', 'school', 'food', 'shop']],
  ['I have ___ in my head.', 'pain', ['pain', 'ticket', 'train', 'home']],
  ['Thank you very ___.', 'much', ['much', 'red', 'fast', 'left']],
];

export function gen(mode, n = 10, signs = SIGNS) {
  const L = 'abcdefghij'.split(''),
    out = [];
  const mk = (right, pool) => {
    const o = shuffle([right, ...shuffle(pool.filter((x) => x !== right)).slice(0, 3)]);
    return {
      opts: o,
      a: o.indexOf(right),
    };
  };
  for (let i = 0; i < n; i++) {
    const PL = {
        mix: ['b2t', 't2b', 's2m', 'm2s', 'tf', 'num', 'sc', 'phr'],
        braille: ['b2t', 't2b', 'num'],
        sign: ['s2m', 'm2s'],
        scenario: ['sc'],
        phrase: ['phr'],
      }[mode],
      m = PL ? PL[i % PL.length] : mode,
      l = L[Math.floor(Math.random() * 10)],
      s = shuffle(signs)[0],
      sc = shuffle(SCENARIOS)[0];
    if (m === 'b2t')
      out.push({
        q: 'Which letter is this Braille cell?',
        br: cell(BRAILLE_MAP[l]),
        topic: 'Braille Alphabet',
        hint: 'Only dots 1, 2, 4 and 5 are used for a–j.',
        ...mk(l, L),
      });
    else if (m === 't2b')
      out.push({
        q: `Which cell is the letter "${l}"?`,
        ob: 1,
        topic: 'Braille Alphabet',
        hint: 'Start with a = dot 1.',
        ...mk(
          cell(BRAILLE_MAP[l]),
          L.map((x) => cell(BRAILLE_MAP[x])),
        ),
      });
    else if (m === 'num') {
      const d = Math.floor(Math.random() * 9) + 1 + '';
      out.push({
        q: 'Which number is this?',
        br: NUM + cell(BRAILLE_MAP['abcdefghij'[d - 1]]),
        topic: 'Braille Numbers',
        hint: 'The first cell is the number sign.',
        ...mk(d, '123456789'.split('')),
      });
    } else if (m === 's2m')
      out.push({
        q: 'What does this sign mean?',
        sg: s.word,
        topic: 'Signs: ' + s.cat,
        hint: 'Category: ' + s.cat,
        ...mk(
          s.word,
          signs.map((x) => x.word),
        ),
      });
    else if (m === 'm2s')
      out.push({
        q: `Which sign means "${s.word}"?`,
        oe: 1,
        topic: 'Signs: ' + s.cat,
        hint: s.meaning,
        ...mk(
          s.word,
          signs.map((x) => x.word),
        ),
      });
    else if (m === 'phr') {
      const t = shuffle(PHR)[0];
      out.push({
        q: 'Complete: ' + t[0],
        topic: 'Phrases',
        hint: 'Think about the situation.',
        ...mk(t[1], t[2]),
      });
    } else if (m === 'sc')
      out.push({
        q: sc.sit,
        topic: 'Scenarios',
        hint: 'Pick the most useful phrase.',
        ...mk(sc.ok, [sc.ok, ...sc.bad]),
      });
    else {
      const t = TF[i % TF.length];
      out.push({
        q: 'True or False: ' + t[0],
        topic: 'Awareness',
        hint: 'Think about accessibility etiquette.',
        opts: ['True', 'False'],
        a: t[1] ? 0 : 1,
      });
    }
  }
  return out;
}
