import {BADGES} from '@/shared/data/badges.js';
import {Bar, Ring} from '@/shared/components/ProgressVisuals.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Stat} from '@/shared/components/StatCard.jsx';
import {levelOf, topicStats} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

function Progress() {
  const {p, lessons} = useApp();
  const lv = levelOf(p.xp),
    avg = p.tests.length
      ? Math.round((p.tests.reduce((s, t) => s + t.score / t.total, 0) / p.tests.length) * 100)
      : 0,
    tot = p.tests.reduce((s, t) => s + t.total, 0),
    cor = p.tests.reduce((s, t) => s + t.score, 0);
  return (
    <>
      <h1>Progress</h1>
      <div className="bento">
        <div className="card">
          <Ring v={Math.round((p.done.length / lessons.length) * 100)} label="Learning" />
          <h3>Learning</h3>
        </div>
        <div className="card">
          <Ring v={avg} label="Test average" />
          <h3>Test average</h3>
        </div>
        <div className="card">
          <Ring v={tot ? Math.round((cor / tot) * 100) : 0} label="Accuracy" />
          <h3>Accuracy</h3>
        </div>
        <Stat e="🔥" n={p.streak} l="Streak" />
        <Stat e="⚡" n={p.xp} l="XP" />
        <Stat e="🎖️" n={lv.name} l="Level" />
      </div>
      <h3>Recent tests</h3>
      {p.tests.length ? (
        <div className="chart">
          {p.tests.slice(-8).map((t, i) => (
            <div key={i} title={`${t.score}/${t.total}`}>
              <span
                style={{
                  height: (t.score / t.total) * 100 + '%',
                }}
              />
              <small>{t.score}</small>
            </div>
          ))}
        </div>
      ) : (
        <Empty t="No tests yet" d="Your chart appears here." />
      )}
      <h3>Topic performance</h3>
      {topicStats(p.tests).map((t) => (
        <div key={t.topic}>
          <p>
            {t.topic} — {t.pct}%
          </p>
          <Bar v={t.pct} />
        </div>
      ))}
      <h3>Badges</h3>
      <div className="grid3">
        {BADGES.map((b) => (
          <div key={b.id} className={'card ach' + (p.badges.includes(b.id) ? '' : ' locked')}>
            <span className="emo">{b.e}</span>
            <b>{b.n}</b>
          </div>
        ))}
      </div>
    </>
  );
}

export default Progress;
