import {useEffect, useMemo, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Braille, Diff, Empty, Loading, Modal, OnlineDef, SignArt} from '@/shared/components.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {useDebounce} from '@/shared/hooks.js';

const DIFFS = ['Easy', 'Medium', 'Hard'];

function Dictionary() {
  const {signs, lessons, toggleFav, isFav} = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [df, setDf] = useState('All');
  const [sort, setSort] = useState('az');
  const [pg, setPg] = useState(1);
  const [sel, setSel] = useState(null);
  const [busy, setBusy] = useState(false);
  const dq = useDebounce(q);
  useEffect(() => {
    setBusy(true);
    const t = setTimeout(() => setBusy(false), 250);
    return () => clearTimeout(t);
  }, [dq, cat, df, sort]);
  const cats = ['All', ...new Set(signs.map((s) => s.cat))];
  const list = useMemo(
    () =>
      signs
        .filter(
          (s) =>
            (cat === 'All' || s.cat === cat) &&
            (df === 'All' || s.diff === df) &&
            (s.word + s.meaning + s.cat).toLowerCase().includes(dq.toLowerCase()),
        )
        .sort((a, b) =>
          sort === 'az'
            ? a.word.localeCompare(b.word)
            : DIFFS.indexOf(a.diff) - DIFFS.indexOf(b.diff),
        ),
    [signs, dq, cat, df, sort],
  );
  const pages = Math.max(1, Math.ceil(list.length / 6)),
    cur = Math.min(pg, pages),
    rel = (s) =>
      lessons.filter(
        (l) =>
          l.title.toLowerCase().includes(s.cat.toLowerCase()) ||
          l.topic.toLowerCase().includes(s.cat.toLowerCase()),
      );
  return (
    <>
      <h1>Accessibility Dictionary</h1>
      <p>Search a word to see meaning, Braille and sign together.</p>
      <div className="filters">
        <input
          type="search"
          aria-label="Search"
          placeholder="Search e.g. hospital"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPg(1);
          }}
          list="sug"
        />
        <datalist id="sug">
          {signs.map((s) => (
            <option key={s.id} value={s.word} />
          ))}
        </datalist>
        <select
          aria-label="Category"
          value={cat}
          onChange={(e) => {
            setCat(e.target.value);
            setPg(1);
          }}
        >
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Difficulty"
          value={df}
          onChange={(e) => {
            setDf(e.target.value);
            setPg(1);
          }}
        >
          {['All', ...DIFFS].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="az">A–Z</option>
          <option value="diff">Difficulty</option>
        </select>
      </div>
      {busy ? (
        <Loading />
      ) : list.length ? (
        <>
          <div className="grid3">
            {list.slice((cur - 1) * 6, cur * 6).map((s) => (
              <article key={s.id} className="card lift">
                <div className="vis">
                  <SignArt word={s.word} />
                </div>
                <h3>{s.word}</h3>
                <Braille text={s.word} />
                <p>{s.meaning}</p>
                <div className="row">
                  <span className="pill">{s.cat}</span>
                  <Diff d={s.diff} />
                </div>
                <div className="row">
                  <button className="btn" onClick={() => setSel(s)}>
                    Details
                  </button>
                  <button
                    className="icon"
                    aria-label="Favorite"
                    aria-pressed={isFav('sign:' + s.id)}
                    onClick={() => toggleFav('sign:' + s.id, s.word)}
                  >
                    {isFav('sign:' + s.id) ? '★' : '☆'}
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="row pager">
            <button className="btn ghost" disabled={cur === 1} onClick={() => setPg(cur - 1)}>
              ← Prev
            </button>
            <span>
              Page {cur} / {pages}
            </span>
            <button className="btn ghost" disabled={cur === pages} onClick={() => setPg(cur + 1)}>
              Next →
            </button>
          </div>
        </>
      ) : (
        <Empty e="🔍" t="No results" d="Try another word or clear the filters." />
      )}
      {sel && (
        <Modal title={sel.word} onClose={() => setSel(null)}>
          <div className="vis">
            <SignArt word={sel.word} size={120} />
          </div>
          <Braille text={sel.word} />
          <p>
            <b>Meaning:</b> {sel.meaning}
          </p>
          <p>
            <b>Useful phrase:</b> “{sel.ex}”
          </p>
          <Braille text={sel.ex} />
          <p>
            <b>Related:</b> {sel.rel.join(', ')}
          </p>
          <p>
            <b>Lessons:</b>{' '}
            {rel(sel)
              .map((l) => l.title)
              .join(', ') || '—'}
          </p>
          <OnlineDef word={sel.word} />{' '}
          <button className="btn" onClick={() => nav('/app/practice')}>
            Practice
          </button>
        </Modal>
      )}
    </>
  );
}

export default Dictionary;
