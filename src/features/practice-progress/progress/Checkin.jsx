import {Link} from 'react-router-dom';
import {useState} from 'react';
import {Ring} from '@/shared/components/ProgressVisuals.jsx';
import {today} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

const MOODS = [
  ['😞', 'Low'],
  ['😕', 'Meh'],
  ['🙂', 'Okay'],
  ['😄', 'Good'],
  ['🤩', 'Great'],
];

function Checkin() {
  const {p, toast} = useApp();
  const [c, setC] = useLocalStorage('sb_checkin', {}),
    [moods, setMoods] = useLocalStorage('sb_moods', []);
  const saved = c.d === today();
  const [f, setF] = useState({
    m: saved ? c.m : '',
    g: saved ? c.g : 3,
  });
  const n = p.hist.filter((h) => new Date(h.t).toISOString().slice(0, 10) === today()).length,
    pct = saved ? Math.min(100, Math.round((n / c.g) * 100)) : 0;
  const save = (e) => {
    e.preventDefault();
    if (!f.m) return toast('Pick how you feel first 🙂');
    setC({
      d: today(),
      m: f.m,
      g: f.g,
    });
    setMoods(
      [
        {
          d: today(),
          m: f.m,
        },
        ...moods.filter((x) => x.d !== today()),
      ].slice(0, 7),
    );
    toast('🌤️ Check-in saved');
  };
  return (
    <>
      <h1>Daily Check-in</h1>
      <form className="glass form" onSubmit={save}>
        <fieldset>
          <legend>How are you feeling?</legend>
          <div className="moods" role="radiogroup" aria-label="Mood">
            {MOODS.map(([e, l]) => (
              <button
                type="button"
                key={e}
                role="radio"
                aria-checked={f.m === e}
                aria-label={l}
                title={l}
                className={'mood' + (f.m === e ? ' on' : '')}
                onClick={() =>
                  setF({
                    ...f,
                    m: e,
                  })
                }
              >
                {e}
              </button>
            ))}
          </div>
        </fieldset>
        <label>
          Today’s goal: <b>{f.g}</b> {f.g === 1 ? 'activity' : 'activities'}
          <input
            type="range"
            min="1"
            max="5"
            value={f.g}
            onChange={(e) =>
              setF({
                ...f,
                g: +e.target.value,
              })
            }
          />
        </label>
        <small>Lessons, practice and tests all count as activities.</small>
        <button className="btn">{saved ? 'Update check-in' : 'Save check-in'}</button>
      </form>
      {saved && (
        <div
          className="card center"
          style={{
            margin: '1rem 0',
          }}
        >
          <Ring v={pct} label="Goal progress" />
          <h3>
            {n}/{c.g} activities today
          </h3>
          <p>
            {pct >= 100 ? 'Goal reached — amazing work! 🎉' : 'Keep going, you are getting there.'}
          </p>
          {pct < 100 && (
            <Link className="btn" to="/app/learn">
              Start learning
            </Link>
          )}
        </div>
      )}
      {moods.length > 0 && (
        <>
          <h3>Your last check-ins</h3>
          <div className="row">
            {moods.map((m) => (
              <div
                key={m.d}
                className="card center"
                style={{
                  padding: '.7rem 1rem',
                }}
              >
                <span className="emo">{m.m}</span>
                <small>
                  {new Date(m.d).toLocaleDateString('en', {
                    weekday: 'short',
                  })}
                </small>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Checkin;
