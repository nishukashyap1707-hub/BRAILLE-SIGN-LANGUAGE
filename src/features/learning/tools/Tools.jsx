import {useState, useMemo} from 'react';
import {Braille, SignArt, Empty} from '@/shared/components.jsx';
import {PHRASES, EMERGENCY, SCENARIOS} from '@/shared/data.js';
import {useApp} from '@/context/AppContext.jsx';
import {Link, useParams} from 'react-router-dom';

export function Communicate() {
  const {speak} = useApp();
  const [t, setT] = useState('');
  return (
    <>
      <h1>Communication Center</h1>
      <label className="glass">
        Type a message
        <textarea rows="3" value={t} onChange={(e) => setT(e.target.value)} />
      </label>
      <div className="grid2">
        <div className="glass">
          <b>Braille</b>
          <br />
          <Braille text={t || ' '} />
        </div>
        <div className="glass">
          <b>Text</b>
          <p className="big">{t || '—'}</p>
        </div>
      </div>
      <div className="row">
        <button className="btn big" onClick={() => t && speak(t)}>
          🔊 Speak
        </button>
        <button className="btn ghost big" onClick={() => setT('')}>
          Clear
        </button>
      </div>
      <h3>Useful phrases</h3>
      <div className="row">
        {PHRASES.map((x) => (
          <button key={x} className="chip big" onClick={() => setT(x)}>
            {x}
          </button>
        ))}
      </div>
    </>
  );
}

export function Emergency() {
  const {speak} = useApp();
  return (
    <>
      <h1>Emergency Communication</h1>
      <p className="notice">
        ⚠️ Communication aid only. This website does <b>not</b> contact emergency services — call
        your local emergency number.
      </p>
      <div className="grid2">
        {EMERGENCY.map(([t, e, d]) => (
          <article key={t} className="card sos">
            <h2>{t}</h2>
            <Braille text={t} />
            <div className="row">
              <SignArt word={e} size={70} />
              <p>
                <b>Sign reference:</b> learn “{t.toLowerCase()}” in the Dictionary.
                <br />
                {d}
              </p>
            </div>
            <button className="btn big" onClick={() => speak(t.toLowerCase())}>
              🔊 Say it
            </button>
          </article>
        ))}
      </div>
    </>
  );
}

export function Scenarios() {
  return (
    <>
      <h1>Real-Life Scenarios</h1>
      <div className="grid3">
        {SCENARIOS.map((s) => (
          <Link key={s.id} to={'/app/scenarios/' + s.id} className="card lift">
            <SignArt word={s.sign} />
            <h3>{s.name}</h3>
            <p>{s.sit}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Scenario() {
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
