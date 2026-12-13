import {useState} from 'react';
import {useApp} from '@/context/AppContext.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

/* ---------- Feedback ---------- */
function Feedback() {
  const {user, toast} = useApp();
  const [all, setAll] = useLocalStorage('sb_feedback', []);
  const [f, setF] = useState({
      r: 0,
      c: 'General',
      m: '',
    }),
    [hv, setHv] = useState(0),
    [er, setEr] = useState({}),
    [sent, setSent] = useState(false);
  const go = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.r) x.r = 'Please choose a star rating.';
    if (f.m.trim().length < 10) x.m = 'Message needs 10+ characters.';
    setEr(x);
    if (Object.keys(x).length) return;
    setAll(
      [
        {
          ...f,
          n: user ? user.name : 'Guest',
          t: Date.now(),
        },
        ...all,
      ].slice(0, 20),
    );
    setSent(true);
    toast('💌 Thanks for your feedback!');
  };
  if (sent)
    return (
      <div className="glass center">
        <span className="emo">💌</span>
        <h2>Thank you!</h2>
        <p>Your feedback helps SignBridge grow.</p>
        <button
          className="btn"
          onClick={() => {
            setSent(false);
            setF({
              r: 0,
              c: 'General',
              m: '',
            });
          }}
        >
          Send another
        </button>
      </div>
    );
  return (
    <>
      <h1>Feedback</h1>
      <form className="glass form" onSubmit={go} noValidate>
        <fieldset>
          <legend>Your rating</legend>
          <div role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                role="radio"
                aria-checked={f.r === n}
                aria-label={n + ' star' + (n > 1 ? 's' : '')}
                className={'star' + (n <= (hv || f.r) ? ' on' : '')}
                onMouseEnter={() => setHv(n)}
                onMouseLeave={() => setHv(0)}
                onClick={() =>
                  setF({
                    ...f,
                    r: n,
                  })
                }
              >
                ★
              </button>
            ))}
          </div>
          {er.r && <em role="alert">{er.r}</em>}
        </fieldset>
        <label>
          Category
          <select
            value={f.c}
            onChange={(e) =>
              setF({
                ...f,
                c: e.target.value,
              })
            }
          >
            {[
              'General',
              'Lessons',
              'Braille Translator',
              'Sign Language',
              'Daily Test',
              'Design',
              'Bug report',
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea
            rows="4"
            maxLength="300"
            value={f.m}
            onChange={(e) =>
              setF({
                ...f,
                m: e.target.value,
              })
            }
            placeholder="Tell us what you liked or what to improve…"
          />
          <small>{f.m.length}/300</small>
          {er.m && <em role="alert">{er.m}</em>}
        </label>
        <button className="btn">Send feedback</button>
      </form>
      {all.length > 0 && (
        <>
          <h3>Your recent feedback</h3>
          {all.slice(0, 3).map((a) => (
            <div key={a.t} className="card">
              <b>
                {'★'.repeat(a.r)}
                {'☆'.repeat(5 - a.r)}
              </b>{' '}
              · {a.c}
              <p>{a.m}</p>
            </div>
          ))}
        </>
      )}
    </>
  );
}

export default Feedback;
