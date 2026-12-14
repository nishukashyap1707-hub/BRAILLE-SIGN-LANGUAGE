import {Link} from 'react-router-dom';
import {useState} from 'react';
import {Diff} from '@/shared/components/StatCard.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Hand} from '@/shared/components/SignGraphics.jsx';
import {Vis} from '@/shared/components/SignVisual.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Learn() {
  const {lessons, p, toggleFav, isFav} = useApp();
  const [tab, setTab] = useState('braille');
  const list = lessons.filter((l) => l.track === tab);
  return (
    <>
      <h1>Learning Center</h1>
      <div className="tabs" role="tablist">
        {['braille', 'sign'].map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={tab === t ? 'on' : ''}
            onClick={() => setTab(t)}
          >
            {t === 'braille' ? (
              '⠃ Braille'
            ) : (
              <>
                <Hand /> Sign Language
              </>
            )}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid3">
          {list.map((l) => (
            <article key={l.id} className="card lift">
              <div className="vis">
                <Vis l={l} />
              </div>
              <h3>{l.title}</h3>
              <p>{l.meaning}</p>
              <div className="row">
                <Diff d={l.diff} />
                <span>{p.done.includes(l.id) ? '✅ Done' : '○ Not done'}</span>
              </div>
              <div className="row">
                <Link className="btn" to={'/app/learn/' + l.id}>
                  Open
                </Link>
                <Link className="btn ghost" to="/app/practice">
                  Practice
                </Link>
                <button
                  className="icon"
                  aria-pressed={isFav('lesson:' + l.id)}
                  aria-label="Favorite"
                  onClick={() => toggleFav('lesson:' + l.id, l.title)}
                >
                  {isFav('lesson:' + l.id) ? '★' : '☆'}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty t="No lessons" d="Add some in the admin panel." />
      )}
    </>
  );
}

export default Learn;
