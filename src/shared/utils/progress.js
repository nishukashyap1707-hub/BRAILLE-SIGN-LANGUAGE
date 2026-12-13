export const today = () => new Date().toISOString().slice(0, 10);

export const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

export const LEVELS = [
  [0, 'Beginner'],
  [100, 'Learner'],
  [300, 'Communicator'],
  [600, 'Accessibility Champion'],
];

export const levelOf = (xp) => {
  let i = 0;
  LEVELS.forEach((l, k) => {
    if (xp >= l[0]) i = k;
  });
  const nx = LEVELS[i + 1];
  return {
    name: LEVELS[i][1],
    i,
    pct: nx ? Math.round(((xp - LEVELS[i][0]) / (nx[0] - LEVELS[i][0])) * 100) : 100,
  };
};

export const topicStats = (tests) => {
  const t = {};
  tests.forEach((r) =>
    r.items.forEach(([tp, ok]) => {
      t[tp] = t[tp] || {
        c: 0,
        n: 0,
      };
      t[tp].n++;
      if (ok) t[tp].c++;
    }),
  );
  return Object.entries(t)
    .map(([topic, {c, n}]) => ({
      topic,
      c,
      n,
      pct: Math.round((c / n) * 100),
    }))
    .sort((a, b) => a.pct - b.pct);
};

export const addToHistory = (x, type, text) =>
  [
    {
      type,
      text,
      t: Date.now(),
    },
    ...x.hist,
  ].slice(0, 60);
