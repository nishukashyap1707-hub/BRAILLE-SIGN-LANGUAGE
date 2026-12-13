import {Link} from 'react-router-dom';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Review() {
  const {p} = useApp();
  const r = p.tests[p.tests.length - 1];
  if (!r?.detail)
    return (
      <Empty t="Nothing to review" d="Finish a daily test first.">
        <Link className="btn" to="/app/test">
          Take test
        </Link>
      </Empty>
    );
  return (
    <>
      <h1>Answer Review</h1>
      {r.detail.map((d, i) => {
        const ok = d.you === d.right;
        return (
          <div key={i} className={'card ' + (ok ? 'okc' : 'badc')}>
            <b>
              {i + 1}. {d.q}
            </b>
            <p>
              Your answer: {d.you == null ? '—' : d.ob ? <Braille raw text={d.you} /> : d.you}{' '}
              {ok ? '✅' : '❌'}
            </p>
            {!ok && <p>Correct: {d.ob ? <Braille raw text={d.right} /> : d.right}</p>}
          </div>
        );
      })}
    </>
  );
}

export default Review;
