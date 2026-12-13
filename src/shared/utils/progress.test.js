import {describe, expect, it} from 'vitest';
import {addToHistory, levelOf, shuffle, topicStats} from './progress.js';

describe('levelOf (XP to level)', () => {
  it('starts at Beginner with 0%', () => {
    expect(levelOf(0)).toMatchObject({name: 'Beginner', i: 0, pct: 0});
  });
  it('calculates the percentage towards the next level', () => {
    expect(levelOf(150)).toMatchObject({name: 'Learner', i: 1, pct: 25}); // 50 of 200 XP
  });
  it('moves up exactly at the level boundary', () => {
    expect(levelOf(99).name).toBe('Beginner');
    expect(levelOf(100).name).toBe('Learner');
    expect(levelOf(300).name).toBe('Communicator');
  });
  it('stays at 100% on the top level', () => {
    expect(levelOf(5000)).toMatchObject({name: 'Accessibility Champion', pct: 100});
  });
});

describe('topicStats (progress per topic)', () => {
  const tests = [
    {
      items: [
        ['Braille', true],
        ['Signs', false],
        ['Braille', false],
      ],
    },
    {
      items: [
        ['Braille', true],
        ['Signs', false],
      ],
    },
  ];
  it('counts correct answers and percentage per topic, weakest first', () => {
    expect(topicStats(tests)).toEqual([
      {topic: 'Signs', c: 0, n: 2, pct: 0},
      {topic: 'Braille', c: 2, n: 3, pct: 67},
    ]);
  });
  it('returns an empty list when there are no tests', () => {
    expect(topicStats([])).toEqual([]);
  });
});

describe('addToHistory', () => {
  it('puts the newest entry first and keeps at most 60', () => {
    const old = {hist: Array.from({length: 60}, (_, i) => ({type: 'Old', text: 'x' + i, t: i}))};
    const next = addToHistory(old, 'Lesson', 'Completed b1');
    expect(next).toHaveLength(60);
    expect(next[0]).toMatchObject({type: 'Lesson', text: 'Completed b1'});
  });
});

describe('shuffle', () => {
  it('keeps the same items and does not change the original array', () => {
    const list = [1, 2, 3, 4, 5];
    const result = shuffle(list);
    expect([...result].sort()).toEqual(list);
    expect(list).toEqual([1, 2, 3, 4, 5]);
  });
});
