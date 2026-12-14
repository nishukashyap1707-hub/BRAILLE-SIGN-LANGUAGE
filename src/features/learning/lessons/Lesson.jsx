import {Link, useParams} from 'react-router-dom';
import {Diff} from '@/shared/components/StatCard.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Vis} from '@/shared/components/SignVisual.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Lesson() {
  const {id} = useParams();
  const {lessons, p, complete, toggleFav, isFav} = useApp();
  const l = lessons.find((x) => x.id === id);
  if (!l)
    return (
      <Empty e="🔍" t="Lesson not found" d="Check the link.">
        <Link className="btn" to="/app/learn">
          Back
        </Link>
      </Empty>
    );
  return (
    <article className="lesson">
      <Link to="/app/learn">← Back</Link>
      <div className="vis big">
        <Vis l={l} />
      </div>
      <h1>{l.title}</h1>
      <Diff d={l.diff} />
      <h3>Meaning</h3>
      <p>{l.meaning}</p>
      <h3>Explanation</h3>
      <p>{l.explain}</p>
      <h3>Example</h3>
      <p>{l.ex}</p>
      <div className="row">
        <button className="btn" disabled={p.done.includes(l.id)} onClick={() => complete(l)}>
          {p.done.includes(l.id) ? 'Completed ✅' : 'Mark complete'}
        </button>
        <Link className="btn ghost" to="/app/practice">
          Practice
        </Link>
        <button className="btn ghost" onClick={() => toggleFav('lesson:' + l.id, l.title)}>
          {isFav('lesson:' + l.id) ? '★ Saved' : '☆ Favorite'}
        </button>
      </div>
    </article>
  );
}

export default Lesson;
