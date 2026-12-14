import {useState} from 'react';
import {BADGES} from '@/shared/data/badges.js';
import {Empty} from '@/shared/components/PageStates.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Library({start = 'Favorites'}) {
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

export default Library;
