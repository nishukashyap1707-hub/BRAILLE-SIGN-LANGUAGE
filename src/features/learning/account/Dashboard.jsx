import {Link} from 'react-router-dom';
import {BADGES} from '@/shared/data.js';
import {Bar, Ring, Diff, Stat, Hand} from '@/shared/components.jsx';
import {levelOf, topicStats} from '@/shared/utils.js';
import {useApp} from '@/context/AppContext.jsx';

/* ---------- learner ---------- */
function Dashboard() {
  const {user, p, lessons} = useApp();
  const lv = levelOf(p.xp),
    pct = Math.round((p.done.length / lessons.length) * 100),
    h = new Date().getHours(),
    g = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
  const weak = topicStats(p.tests)
      .filter((t) => t.pct < 70)
      .slice(0, 3),
    next = lessons.find((l) => !p.done.includes(l.id));
  return (
    <>
      <h1>
        Good {g}, {user.name} <Hand />
      </h1>
      <div className="journey">
        {[
          ['Learn', '/app/learn', '📚'],
          ['Practice', '/app/practice', '🎯'],
          ['Test', '/app/test', '📝'],
          ['Review', '/app/revision', '🔁'],
        ].map(([t, l, e]) => (
          <Link key={t} to={l} className="step">
            <b>{e}</b>
            {t}
          </Link>
        ))}
      </div>
      <div className="bento">
        <div className="card wide">
          <h3>Overall progress</h3>
          <div className="row">
            <Ring v={pct} label="Overall" />
            <div>
              <p>
                {p.done.length}/{lessons.length} lessons
              </p>
              <p>
                Level: <b>{lv.name}</b>
              </p>
              <Bar v={lv.pct} label="Level progress" />
            </div>
          </div>
        </div>
        <Stat e="🔥" n={p.streak} l="Day streak" />
        <Stat e="⚡" n={p.xp} l="XP" />
        <div className="card">
          <h3>Recommended lesson</h3>
          {next ? (
            <>
              <p>{next.title}</p>
              <Link className="btn" to={'/app/learn/' + next.id}>
                Start
              </Link>
            </>
          ) : (
            <p>All done! 🎉</p>
          )}
        </div>
        <div className="card">
          <h3>Daily test</h3>
          <p>10 questions · 15 minutes</p>
          <Link className="btn coral" to="/app/test">
            Take test
          </Link>
        </div>
        <div className="card">
          <h3>Weak topics</h3>
          {weak.length ? (
            weak.map((w) => (
              <p key={w.topic}>
                {w.topic} — {w.pct}%
              </p>
            ))
          ) : (
            <p>Take a test to find them.</p>
          )}
        </div>
        <div className="card wide">
          <h3>Recent activity</h3>
          {p.hist.length ? (
            p.hist.slice(0, 4).map((h, i) => (
              <p key={i}>
                <Diff d={h.type === 'Test' ? 'Hard' : 'Easy'} /> {h.text}
              </p>
            ))
          ) : (
            <p>Nothing yet — start a lesson!</p>
          )}
        </div>
        <div className="card">
          <h3>Achievements</h3>
          <p className="badges">
            {BADGES.filter((b) => p.badges.includes(b.id)).map((b) => (
              <span key={b.id} title={b.n}>
                {b.e}
              </span>
            )) || ''}
          </p>
          <p>
            {p.badges.length}/{BADGES.length} unlocked
          </p>
        </div>
        <div className="card">
          <h3>Favorites</h3>
          <p>{p.favs.length} saved</p>
          <Link to="/app/library">Open library →</Link>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
