import {useState, useEffect, useRef} from 'react';
import {BADGES} from '@/shared/data.js';
import {Empty} from '@/shared/components.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {levelOf} from '@/shared/utils.js';

export function Library({start = 'Favorites'}) {
  const {p, toggleFav} = useApp();
  const [tab, setTab] = useState(start);
  return (
    <>
      <h1>Library</h1>
      <div className="tabs">
        {['Favorites', 'History', 'Achievements'].map((t) => (
          <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Favorites' &&
        (p.favs.length ? (
          p.favs.map((f) => (
            <p key={f.k} className="card row between">
              {f.label}
              <button className="icon" onClick={() => toggleFav(f.k, f.label)} aria-label="Remove">
                ★
              </button>
            </p>
          ))
        ) : (
          <Empty t="No favorites" d="Tap ☆ on lessons, signs or translations." />
        ))}
      {tab === 'History' &&
        (p.hist.length ? (
          p.hist.map((h, i) => (
            <p key={i} className="card">
              <b>{h.type}</b> · {h.text} <small>{new Date(h.t).toLocaleString()}</small>
            </p>
          ))
        ) : (
          <Empty t="No history" d="Your activity will appear here." />
        ))}
      {tab === 'Achievements' && (
        <div className="grid3">
          {BADGES.map((b) => (
            <div key={b.id} className={'card ach' + (p.badges.includes(b.id) ? '' : ' locked')}>
              <span className="emo">{b.e}</span>
              <b>{b.n}</b>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export function Notifications() {
  const {notifs} = useApp();
  const [n, setN] = useState(8);
  const ref = useRef();
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setN((x) => x + 8));
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, [notifs.length]);
  return (
    <>
      <h1>Notifications</h1>
      {notifs.length ? (
        notifs.slice(0, n).map((x, i) => (
          <p key={i} className="card row between">
            {x.m}
            <small>{new Date(x.t).toLocaleTimeString()}</small>
          </p>
        ))
      ) : (
        <Empty t="No notifications" d="Achievements and updates appear here." />
      )}
      <div
        ref={ref}
        style={{
          height: 10,
        }}
      />
    </>
  );
}

export function Profile() {
  const {user, setUser, p, toast} = useApp();
  const [f, setF] = useState(user);
  const [er, setEr] = useState('');
  const lv = levelOf(p.xp);
  const save = (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setEr('Name must be at least 2 characters.');
    if (f.bio.length > 120) return setEr('Bio max 120 characters.');
    setEr('');
    setUser(f);
    toast('Profile updated');
  };
  return (
    <>
      <h1>Profile</h1>
      <div className="bento">
        <div className="card wide">
          <div className="avatar">{user.name[0].toUpperCase()}</div>
          <h3>{user.name}</h3>
          <p>
            {lv.name} · {p.xp} XP · 🔥 {p.streak} · {p.done.length} lessons · {p.badges.length}{' '}
            badges
          </p>
        </div>
      </div>
      <form className="glass form" onSubmit={save}>
        <label>
          Name
          <input
            value={f.name}
            onChange={(e) =>
              setF({
                ...f,
                name: e.target.value,
              })
            }
          />
        </label>
        <label>
          Bio
          <textarea
            value={f.bio}
            onChange={(e) =>
              setF({
                ...f,
                bio: e.target.value,
              })
            }
          />
        </label>
        <label>
          Favorite topic
          <select
            value={f.interest}
            onChange={(e) =>
              setF({
                ...f,
                interest: e.target.value,
              })
            }
          >
            <option>Braille</option>
            <option>Sign Language</option>
          </select>
        </label>
        {er && <em>{er}</em>}
        <button className="btn">Save</button>
      </form>
    </>
  );
}
