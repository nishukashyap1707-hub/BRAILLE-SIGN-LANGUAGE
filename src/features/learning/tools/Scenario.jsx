import {Link, useParams} from 'react-router-dom';
import {useMemo, useState} from 'react';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {SCENARIOS} from '@/shared/data/scenarios.js';
import {SignArt} from '@/shared/components/SignGraphics.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Scenario() {
  const {id} = useParams();
  const {signs, upd, toast} = useApp();
  const s = SCENARIOS.find((x) => x.id === id);
  const [pick, setPick] = useState(null);
  const opts = useMemo(() => (s ? [s.ok, ...s.bad].sort(() => Math.random() - 0.5) : []), [id]);
  if (!s)
    return (
      <Empty t="Scenario not found" d="Pick one from the list.">
        <Link className="btn" to="/app/scenarios">
          Back
        </Link>
      </Empty>
    );
  const sg = signs.find((x) => x.word === s.sign);
  return (
    <>
      <Link to="/app/scenarios">← All scenarios</Link>
      <h1>{s.name}</h1>
      <div className="glass">
        <b>Situation:</b> {s.sit}
      </div>
      <h3>Choose the best response</h3>
      <div className="opts">
        {opts.map((o) => (
          <button
            key={o}
            disabled={pick}
            className={'opt' + (pick && o === s.ok ? ' good' : pick === o ? ' bad' : '')}
            onClick={() => {
              setPick(o);
              if (o === s.ok) {
                upd((x) => ({
                  xp: x.xp + 5,
                }));
                toast('Correct! +5 XP');
              }
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {pick && (
        <div className="glass" role="status">
          <p>
            {pick === s.ok ? '✅ Correct!' : '❌ Not quite — the best phrase is “' + s.ok + '”.'}
          </p>
          <p>Braille:</p>
          <Braille text={s.ok} />
          {sg && (
            <p>
              Sign reference: <SignArt word={sg.word} size={70} /> {sg.word}
            </p>
          )}
          <div className="row">
            <button className="btn" onClick={() => setPick(null)}>
              Retry
            </button>
            <Link className="btn ghost" to="/app/practice">
              Practice
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Scenario;
