import {describe, expect, it} from 'vitest';
import {gen} from './quizGenerator.js';

const MODES = ['b2t', 't2b', 's2m', 'm2s', 'num', 'sc', 'tf', 'braille', 'sign', 'phr', 'mix'];

describe('gen (quiz question generator)', () => {
  it.each(MODES)('creates the requested number of valid questions for mode %s', (mode) => {
    const questions = gen(mode, 6);
    expect(questions).toHaveLength(6);
    for (const q of questions) {
      expect(q.q).toEqual(expect.any(String));
      expect(q.opts.length).toBeGreaterThanOrEqual(2);
      expect(q.a).toBeGreaterThanOrEqual(0);
      expect(q.a).toBeLessThan(q.opts.length);
      expect(q.topic).toEqual(expect.any(String));
    }
  });
  it('never repeats an option inside one question', () => {
    for (const q of gen('mix', 20)) expect(new Set(q.opts).size).toBe(q.opts.length);
  });
});
