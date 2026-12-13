import {Link, useParams} from 'react-router-dom';
import {BADGES} from '@/shared/data/badges.js';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {LEVELS, levelOf} from '@/shared/utils/progress.js';
import {Stat} from '@/shared/components/StatCard.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Stats() {
  const {view} = useParams();
  const {p, lessons} = useApp();
  const lv = levelOf(p.xp),
    avg = p.tests.length
      ? Math.round((p.tests.reduce((s, t) => s + t.score / t.total, 0) / p.tests.length) * 100)
      : 0;
  if (view === 'streaks')
    return (
      <>
        <h1>Streaks</h1>
        <div className="glass center">
          <b className="big">{p.streak} day streak</b>
          <div
            className="row"
            style={{
              justifyContent: 'center',
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <span key={d} className={'dayd' + (d <= p.streak ? ' on' : '')}>
                {d}
              </span>
            ))}
          </div>
          <p>Come back daily. 7 days unlocks a badge.</p>
        </div>
      </>
    );
  if (view === 'xp')
    return (
      <>
        <h1>XP &amp; Levels</h1>
        <div className="card">
          <h3>
            {p.xp} XP · {lv.name}
          </h3>
          <Bar v={lv.pct} label="Level progress" />
        </div>
        {LEVELS.map(([x, n], i) => (
          <p key={n} className={'card row between' + (i > lv.i ? ' locked' : '')}>
            {n}
            <b>{x} XP</b>
          </p>
        ))}
        <p>Earn XP: lesson +20, practice +2 per correct answer, test +5 per correct answer +10.</p>
      </>
    );
  if (view === 'statistics')
    return (
      <>
        <h1>Learning Statistics</h1>
        <div className="bento">
          <Stat e="📚" n={p.done.length + '/' + lessons.length} l="Lessons" />
          <Stat e="📝" n={p.tests.length} l="Tests" />
          <Stat e="🎯" n={avg + '%'} l="Test average" />
          <Stat
            e="🎯"
            n={p.hist.filter((h) => h.type === 'Practice').length}
            l="Practice sessions"
          />
          <Stat e="⭐" n={p.favs.length} l="Favorites" />
          <Stat e="⚡" n={p.xp} l="XP" />
        </div>
      </>
    );
  return (
    <>
      <h1>{view === 'badges' ? 'Badges' : 'Achievements'}</h1>
      <div className="row">
        <Link className="chip" to="/app/stats/achievements">
          Achievements
        </Link>
        <Link className="chip" to="/app/stats/badges">
          Badges
        </Link>
        <Link className="chip" to="/app/stats/streaks">
          Streaks
        </Link>
        <Link className="chip" to="/app/stats/xp">
          XP &amp; Levels
        </Link>
        <Link className="chip" to="/app/stats/statistics">
          Statistics
        </Link>
      </div>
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

export default Stats;
