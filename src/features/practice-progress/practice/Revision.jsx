import {Link, useNavigate} from 'react-router-dom';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {topicStats} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

function Revision() {
  const {p} = useApp();
  const nav = useNavigate();
  const st = topicStats(p.tests);
  if (!st.length)
    return (
      <Empty t="No data yet" d="Take a daily test and we will recommend topics.">
        <Link className="btn" to="/app/test">
          Take test
        </Link>
      </Empty>
    );
  const G = [
    ['🚨 Needs Revision', (t) => t.pct < 50],
    ['🔧 Practice More', (t) => t.pct >= 50 && t.pct < 70],
    ['🌗 Almost Mastered', (t) => t.pct >= 70 && t.pct < 90],
    ['💪 Strong Topics', (t) => t.pct >= 90],
  ];
  return (
    <>
      <h1>Recommended for You</h1>
      <p>
        Rules: under 50% needs revision, 50–69% practice more, 70–89% almost mastered, 90%+ strong
        (based on all your test answers).
      </p>
      {G.map(([h, f]) => {
        const l = st.filter(f);
        return (
          <section key={h}>
            <h3>{h}</h3>
            {l.length ? (
              <div className="grid3">
                {l.map((t) => (
                  <div key={t.topic} className="card">
                    <b>{t.topic}</b>
                    <p>
                      Reason: {t.n - t.c} wrong out of {t.n} answers.
                    </p>
                    <Bar v={t.pct} />
                    <button className="btn" onClick={() => nav('/app/learn')}>
                      Start Revision
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p>—</p>
            )}
          </section>
        );
      })}
    </>
  );
}

export default Revision;
