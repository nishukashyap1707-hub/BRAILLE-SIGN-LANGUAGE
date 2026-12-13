import {useMemo, useState} from 'react';
import {SignArt} from '@/shared/components/SignGraphics.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {shuffle} from '@/shared/utils/progress.js';

function Match() {
  const {signs, practiceDone} = useApp();
  const [r, setR] = useState(0);
  const pairs = useMemo(() => shuffle(signs).slice(0, 5), [r, signs]);
  const right = useMemo(() => shuffle(pairs), [pairs]);
  const [a, setA] = useState(null);
  const [done, setDone] = useState([]);
  const [bad, setBad] = useState(null);
  const [tries, setTries] = useState(0);
  const pick = (p) => {
    if (!a || done.includes(p.id)) return;
    setTries((t) => t + 1);
    if (a.id === p.id) {
      const d = [...done, p.id];
      setDone(d);
      setA(null);
      if (d.length === 5) practiceDone(Math.max(5 - (tries + 1 - 5), 1), 5, 'Matching');
    } else {
      setBad(p.id);
      setTimeout(() => setBad(null), 600);
    }
  };
  const again = () => {
    setR(r + 1);
    setDone([]);
    setA(null);
    setTries(0);
  };
  return (
    <>
      <h1>Matching Practice</h1>
      <p>Pick a word, then pick its sign.</p>
      <div className="grid2">
        <div className="opts">
          {pairs.map((p) => (
            <button
              key={p.id}
              disabled={done.includes(p.id)}
              className={
                'opt' + (a?.id === p.id ? ' sel' : '') + (done.includes(p.id) ? ' good' : '')
              }
              onClick={() => setA(p)}
            >
              {p.word}
            </button>
          ))}
        </div>
        <div className="opts">
          {right.map((p) => (
            <button
              key={p.id}
              disabled={done.includes(p.id)}
              aria-label={'Sign option'}
              className={'opt' + (done.includes(p.id) ? ' good' : bad === p.id ? ' bad' : '')}
              onClick={() => pick(p)}
            >
              <SignArt word={p.word} size={64} />
            </button>
          ))}
        </div>
      </div>
      {done.length === 5 && (
        <div className="glass center" role="status">
          <h3>All matched in {tries} tries!</h3>
          <button className="btn" onClick={again}>
            Play again
          </button>
        </div>
      )}
    </>
  );
}

export default Match;
