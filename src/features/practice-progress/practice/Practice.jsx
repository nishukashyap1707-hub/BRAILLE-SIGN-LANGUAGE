import {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import Quiz from '@/features/practice-progress/practice/Quiz.jsx';
import {gen} from '@/shared/data/quizGenerator.js';
import {useApp} from '@/context/AppContext.jsx';

const MODES = [
  ['b2t', 'Braille → Text'],
  ['t2b', 'Text → Braille'],
  ['s2m', 'Sign → Meaning'],
  ['m2s', 'Meaning → Sign'],
  ['num', 'Fill: Numbers'],
  ['sc', 'Scenario'],
  ['tf', 'True / False'],
  ['braille', 'Braille Practice'],
  ['sign', 'Sign Practice'],
  ['phr', 'Phrase Practice'],
  ['mix', 'Mixed'],
];

function Practice() {
  const {signs, practiceDone} = useApp();
  const [mode, setMode] = useState(null);
  const [df, setDf] = useState(5);
  const [qs, setQs] = useState(null);
  const [res, setRes] = useState(null);
  const start = (m) => {
    setMode(m);
    setRes(null);
    setQs(gen(m, df, signs));
  };
  const {mode: pm} = useParams();
  useEffect(() => {
    if (pm && !qs && !res) start(pm);
  }, [pm]);
  if (res)
    return (
      <div className="glass center">
        <h1>
          Score {res.c}/{res.n}
        </h1>
        <div className="row">
          <button className="btn" onClick={() => start(mode)}>
            Retry
          </button>
          <button
            className="btn ghost"
            onClick={() => {
              setQs(null);
              setRes(null);
            }}
          >
            Change mode
          </button>
        </div>
      </div>
    );
  if (qs)
    return (
      <Quiz
        qs={qs}
        instant
        onDone={(items) => {
          const c = items.filter((x) => x[1]).length;
          practiceDone(c, items.length, mode);
          setRes({
            c,
            n: items.length,
          });
        }}
      />
    );
  return (
    <>
      <h1>Practice Zone</h1>
      <label>
        Difficulty{' '}
        <select value={df} onChange={(e) => setDf(+e.target.value)}>
          <option value={5}>Easy (5)</option>
          <option value={8}>Medium (8)</option>
          <option value={12}>Hard (12)</option>
        </select>
      </label>
      <div className="grid3">
        {MODES.map(([m, l]) => (
          <button key={m} className="card lift" onClick={() => start(m)}>
            <h3>{l}</h3>
          </button>
        ))}
      </div>
    </>
  );
}

export default Practice;
