import {ErrorState, Loading} from '@/shared/components/PageStates.jsx';
import {Reveal} from '@/shared/components/Reveal.jsx';
import {useFetch} from '@/shared/hooks/useFetch.js';

function Resources() {
  const [s, retry] = useFetch('/data/resources.json');
  return (
    <section className="sec">
      <h1>Awareness &amp; Resources</h1>
      {s.st === 'loading' ? (
        <Loading />
      ) : s.st === 'err' ? (
        <ErrorState msg={s.e} retry={retry} />
      ) : s.st === 'empty' ? (
        <p className="state">No resources available yet.</p>
      ) : (
        <div className="grid3">
          {s.d.map((r) => (
            <Reveal key={r.t}>
              <article className="card lift">
                <div className="emo">{r.e}</div>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

export default Resources;
