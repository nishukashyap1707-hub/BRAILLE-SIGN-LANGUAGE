import {useState} from 'react';
import {levelOf} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

function Profile() {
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

export default Profile;
