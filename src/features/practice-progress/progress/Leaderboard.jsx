import {setRange, setSort} from '@/store';
import {useDispatch, useSelector} from 'react-redux';
import {useMemo} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {useApp} from '@/context/AppContext.jsx';

/* ---------- Leaderboard (Redux Toolkit slice) ---------- */
function Leaderboard() {
  const {p, user} = useApp();
  const {rows, range, sort} = useSelector((s) => s.board),
    d = useDispatch();
  const list = useMemo(() => {
    const all = [
      ...rows,
      {
        n: (user ? user.name : 'You') + ' (you)',
        w: p.xp,
        a: p.xp,
        s: p.streak,
        me: 1,
      },
    ].map((r) => ({
      ...r,
      xp: range === 'weekly' ? r.w : r.a,
    }));
    return all.sort((a, b) =>
      sort === 'name' ? a.n.localeCompare(b.n) : sort === 'streak' ? b.s - a.s : b.xp - a.xp,
    );
  }, [rows, range, sort, p.xp, p.streak, user]);
  const max = Math.max(...list.map((r) => r.xp), 1),
    top = list.slice(0, 3),
    medal = ['🥇', '🥈', '🥉'];
  return (
    <>
      <h1>Leaderboard</h1>
      <div className="row">
        {[
          ['weekly', 'This week'],
          ['all', 'All time'],
        ].map(([k, l]) => (
          <button
            key={k}
            className={'chip' + (range === k ? ' on' : '')}
            aria-pressed={range === k}
            onClick={() => d(setRange(k))}
          >
            {l}
          </button>
        ))}
        <select
          aria-label="Sort by"
          style={{
            width: 'auto',
          }}
          value={sort}
          onChange={(e) => d(setSort(e.target.value))}
        >
          <option value="xp">Sort: XP</option>
          <option value="streak">Sort: Streak</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>
      {sort !== 'name' && (
        <div className="podium">
          {[1, 0, 2].map(
            (k) =>
              top[k] && (
                <div key={k} className={'card pod p' + (k + 1) + (top[k].me ? ' me' : '')}>
                  <span className="emo">{medal[k]}</span>
                  <b>{top[k].n}</b>
                  <small>{sort === 'xp' ? top[k].xp + ' XP' : '🔥 ' + top[k].s + ' days'}</small>
                </div>
              ),
          )}
        </div>
      )}
      {list.map((r, i) => (
        <div key={r.n} className={'lb-row' + (r.me ? ' me' : '')}>
          <span className="lb-rank">{i + 1}</span>
          <div>
            <b>{r.n}</b>
            <Bar v={(r.xp / max) * 100} label={r.n + ' XP'} />
          </div>
          <span>
            {r.xp} XP · 🔥{r.s}
          </span>
        </div>
      ))}
      <p>
        <small>Other learners are demo data. Your row uses your real XP and streak.</small>
      </p>
    </>
  );
}

export default Leaderboard;
