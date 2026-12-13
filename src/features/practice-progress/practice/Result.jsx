import {Link} from 'react-router-dom';
import {Bar, Ring} from '@/shared/components/ProgressVisuals.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Stat} from '@/shared/components/StatCard.jsx';
import {topicStats} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

function Result() {
  const {p} = useApp();
  const r = p.tests[p.tests.length - 1];
  if (!r)
    return (
      <Empty t="No test yet" d="Take the daily test first.">
        <Link className="btn" to="/app/test">
          Take test
        </Link>
      </Empty>
    );
  const ts = topicStats([r]),
    weak = topicStats(p.tests).find((t) => t.pct < 100),
    acc = Math.round((r.score / r.total) * 100);
  return (
    <>
      <h1>Test Result</h1>
      <div className="bento">
        <div className="card">
          <Ring v={acc} label="Score" />
          <h3>
            {r.score}/{r.total}
          </h3>
        </div>
        <Stat e="🎯" n={acc + '%'} l="Accuracy" />
        <Stat e="⏱️" n={Math.floor(r.secs / 60) + 'm ' + (r.secs % 60) + 's'} l="Time" />
        <Stat e="✅" n={r.score} l="Correct" />
        <Stat e="❌" n={r.total - r.score} l="Incorrect" />
      </div>
      <h3>Topic performance</h3>
      {ts.map((t) => (
        <div key={t.topic}>
          <p>
            {t.topic} — {t.c}/{t.n}
          </p>
          <Bar v={t.pct} />
        </div>
      ))}
      <div className="row">
        <div className="glass">
          💪 Strong:{' '}
          {ts
            .filter((t) => t.pct >= 70)
            .map((t) => t.topic)
            .join(', ') || '—'}
        </div>
        <div className="glass">
          📉 Weak:{' '}
          {ts
            .filter((t) => t.pct < 70)
            .map((t) => t.topic)
            .join(', ') || '—'}
        </div>
      </div>
      {weak && (
        <div className="notice big">
          You should revise <b>{weak.topic}</b>.
        </div>
      )}
      <div className="row">
        <Link className="btn" to="/app/revision">
          Revision Center
        </Link>
        <Link className="btn ghost" to="/app/review">
          Answer Review
        </Link>
        <Link className="btn ghost" to="/app/test">
          Retake
        </Link>
      </div>
    </>
  );
}

export default Result;
