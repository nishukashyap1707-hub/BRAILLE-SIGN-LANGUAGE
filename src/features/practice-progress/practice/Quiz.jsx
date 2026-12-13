import {useEffect, useState} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Modal} from '@/shared/components/Modal.jsx';
import {SignArt} from '@/shared/components/SignGraphics.jsx';

/* ---------- quiz engine (practice + test) ---------- */
function Quiz({qs, limit, instant, onDone}) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});
  const [hint, setHint] = useState(false);
  const [ask, setAsk] = useState(false);
  const [left, setLeft] = useState(limit || 0);
  const finish = () =>
    onDone(
      qs.map((x, k) => [x.topic, ans[k] === x.a]),
      limit ? limit - left : 0,
      qs.map((x, k) => ({
        q: x.q,
        you: ans[k] != null ? x.opts[ans[k]] : null,
        right: x.opts[x.a],
        ob: x.ob,
      })),
    );
  useEffect(() => {
    if (!limit) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [limit]);
  useEffect(() => {
    if (limit && left <= 0) finish();
  }, [left]);
  const q = qs[i],
    sel = ans[i],
    score = qs.filter((x, k) => ans[k] === x.a).length;
  const pick = (k) => {
    if (instant && sel != null) return;
    setAns({
      ...ans,
      [i]: k,
    });
  };
  return (
    <div className="quiz">
      <div className="row between">
        <span>
          Question {i + 1}/{qs.length}
        </span>
        {limit > 0 && (
          <b className={'timer' + (left < 60 ? ' low' : '')}>
            {String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}
          </b>
        )}
        {instant && <span>Score {score}</span>}
      </div>
      <Bar v={(Object.keys(ans).length / qs.length) * 100} label="Answered" />
      <h2>{q.q}</h2>
      {q.br && (
        <div className="vis">
          <Braille raw text={q.br} />
        </div>
      )}
      {q.sg && (
        <div className="vis">
          <SignArt word={q.sg} size={120} />
        </div>
      )}
      <div className="opts">
        {q.opts.map((o, k) => (
          <button
            key={k}
            className={
              'opt' +
              (instant && sel != null
                ? k === q.a
                  ? ' good'
                  : k === sel
                    ? ' bad'
                    : ''
                : sel === k
                  ? ' sel'
                  : '')
            }
            onClick={() => pick(k)}
          >
            {q.ob ? <Braille raw text={o} /> : q.oe ? <SignArt word={o} size={64} /> : o}
          </button>
        ))}
      </div>
      {instant && sel != null && (
        <p role="status">{sel === q.a ? '✅ Correct!' : '❌ Incorrect'}</p>
      )}
      {hint && <p className="notice">💡 {q.hint}</p>}
      <div className="row">
        <button
          className="btn ghost"
          disabled={i === 0}
          onClick={() => {
            setI(i - 1);
            setHint(false);
          }}
        >
          ← Prev
        </button>
        <button className="btn ghost" onClick={() => setHint(true)}>
          Hint
        </button>
        {i < qs.length - 1 ? (
          <button
            className="btn"
            onClick={() => {
              setI(i + 1);
              setHint(false);
            }}
          >
            Next →
          </button>
        ) : (
          <button className="btn coral" onClick={() => (instant ? finish() : setAsk(true))}>
            Submit
          </button>
        )}
      </div>
      {!instant && (
        <div className="qnav" aria-label="Question navigation">
          {qs.map((_, k) => (
            <button
              key={k}
              className={(k === i ? 'cur ' : '') + (ans[k] != null ? 'done' : '')}
              onClick={() => {
                setI(k);
                setHint(false);
              }}
            >
              {k + 1}
            </button>
          ))}
        </div>
      )}
      {ask && (
        <Modal title="Submit test?" onClose={() => setAsk(false)}>
          <p>
            You answered {Object.keys(ans).length} of {qs.length} questions.
          </p>
          <div className="row">
            <button className="btn coral" onClick={finish}>
              Yes, submit
            </button>
            <button className="btn ghost" onClick={() => setAsk(false)}>
              Keep going
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Quiz;
