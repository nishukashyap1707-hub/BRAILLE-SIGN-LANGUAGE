export const BADGES = [
  {
    id: 'first',
    n: 'First Lesson',
    e: '🌱',
    ok: (p) => p.done.length >= 1,
  },
  {
    id: 'streak',
    n: '7 Day Streak',
    e: '🔥',
    ok: (p) => p.streak >= 7,
  },
  {
    id: 'bb',
    n: 'Braille Beginner',
    e: '⠃',
    ok: (p) => p.done.filter((x) => x[0] === 'b').length >= 3,
  },
  {
    id: 'se',
    n: 'Sign Explorer',
    e: '🤟',
    ok: (p) => p.done.filter((x) => x[0] === 's').length >= 3,
  },
  {
    id: 'perf',
    n: 'Perfect Score',
    e: '💯',
    ok: (p) => p.tests.some((t) => t.score === t.total),
  },
  {
    id: 'ten',
    n: '10 Lessons Completed',
    e: '📚',
    ok: (p) => p.done.length >= 10,
  },
  {
    id: 'cc',
    n: 'Communication Champion',
    e: '🏆',
    ok: (p) => p.xp >= 600,
  },
];
