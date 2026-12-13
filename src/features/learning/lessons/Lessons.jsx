import {Link, useParams} from 'react-router-dom';
import {useState} from 'react';
import {Diff, Empty, Hand, Vis, SignArt, Braille} from '@/shared/components.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {PHRASES} from '@/shared/data.js';
import {BRAILLE_MAP} from '@/shared/utils.js';

export const TR = {
  braille: [
    ['b-alphabet', 'Braille Alphabet'],
    ['b-numbers', 'Braille Numbers'],
    ['b-punctuation', 'Braille Punctuation'],
    ['b-words', 'Braille Words'],
    ['b-phrases', 'Braille Phrases'],
  ],
  sign: [
    ['s-alphabet', 'Sign Alphabet'],
    ['s-numbers', 'Sign Numbers'],
    ['s-common', 'Common Signs'],
    ['s-phrases', 'Common Phrases'],
    ['s-daily', 'Daily Communication'],
  ],
};

export function Learn() {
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

export function LearnHub() {
  return (
    <>
      <h1>Learning Dashboard</h1>
      <div className="grid3">
        {[
          ['braille', 'Braille Learning', 'Alphabet, numbers, punctuation, words, phrases'],
          ['sign', 'Sign Language Learning', 'Alphabet, numbers, common signs, phrases'],
          ['cat', 'Learning Categories', 'Browse sign categories'],
        ].map(([k, t, d]) => (
          <Link
            key={k}
            to={k === 'cat' ? '/app/categories' : '/app/track/' + k}
            className="card lift"
          >
            <SignArt word={k} />
            <h3>{t}</h3>
            <p>{d}</p>
          </Link>
        ))}
      </div>
      <h2>All lessons</h2>
      <Learn />
    </>
  );
}

export function TrackHub() {
  const {track} = useParams();
  const l = TR[track];
  if (!l) return <Empty t="Unknown track" d="Pick Braille or Sign." />;
  return (
    <>
      <h1>{track === 'braille' ? 'Braille Learning' : 'Sign Language Learning'}</h1>
      <div className="grid3">
        {l.map(([k, t]) => (
          <Link key={k} to={'/app/topic/' + k} className="card lift">
            <h3>{t}</h3>
            <p>Open topic →</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Categories() {
  const {signs} = useApp();
  const c = {};
  signs.forEach((s) => (c[s.cat] = (c[s.cat] || 0) + 1));
  return (
    <>
      <h1>Learning Categories</h1>
      <div className="grid3">
        {Object.entries(c).map(([k, v]) => (
          <Link key={k} to="/app/dictionary" className="card lift">
            <h3>{k}</h3>
            <p>{v} signs</p>
          </Link>
        ))}
      </div>
    </>
  );
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

const DIGITS = '1234567890'.split('');

export function Topic() {
  const {key} = useParams();
  const {signs, toggleFav, isFav} = useApp();
  const P = [
    ['.', 'Full stop'],
    [',', 'Comma'],
    ['?', 'Question mark'],
    ['!', 'Exclamation'],
    [';', 'Semicolon'],
    [':', 'Colon'],
    ["'", 'Apostrophe'],
    ['-', 'Hyphen'],
  ];
  const W = (c) => signs.filter((s) => c.includes(s.cat));
  const T = {
    'b-alphabet': LETTERS.map((x) => ({
      k: x,
      t: x.toUpperCase(),
      sub: 'dots ' + BRAILLE_MAP[x],
      br: x,
    })),
    'b-numbers': DIGITS.map((x) => ({
      k: x,
      t: x,
      sub: 'number sign + ' + 'abcdefghij'['1234567890'.indexOf(x)],
      br: x,
    })),
    'b-punctuation': P.map(([x, n]) => ({
      k: x,
      t: n,
      sub: 'dots ' + BRAILLE_MAP[x],
      br: x,
    })),
    'b-words': signs.slice(0, 12).map((s) => ({
      k: s.word,
      t: s.word,
      sub: s.meaning,
      br: s.word,
    })),
    'b-phrases': PHRASES.map((x) => ({
      k: x,
      t: x,
      br: x,
    })),
    's-alphabet': LETTERS.map((x) => ({
      k: x,
      t: x.toUpperCase(),
      sg: x,
    })),
    's-numbers': DIGITS.map((x) => ({
      k: x,
      t: x,
      sg: 'num' + x,
    })),
    's-common': signs.map((s) => ({
      k: s.word,
      t: s.word,
      sub: s.meaning,
      sg: s.word,
    })),
    's-phrases': PHRASES.map((x) => ({
      k: x,
      t: x,
      sgs: x
        .toLowerCase()
        .replace(/[^a-z ]/g, '')
        .split(' ')
        .slice(0, 3),
    })),
    's-daily': W(['Greetings', 'Family', 'Food']).map((s) => ({
      k: s.word,
      t: s.word,
      sub: s.ex,
      sg: s.word,
    })),
  }[key];
  if (!T)
    return (
      <Empty t="Topic not found" d="Go back to the learning dashboard.">
        <Link className="btn" to="/app/learn">
          Back
        </Link>
      </Empty>
    );
  const name = [...TR.braille, ...TR.sign].find((x) => x[0] === key)[1],
    br = key[0] === 'b';
  return (
    <>
      <Link to={'/app/track/' + (br ? 'braille' : 'sign')}>← Back</Link>
      <h1>{name}</h1>
      <div className="grid3">
        {T.map((x) => (
          <article key={x.k} className="card lift">
            <div className="vis">
              {x.br != null ? (
                <Braille text={x.br} />
              ) : x.sgs ? (
                x.sgs.map((w) => <SignArt key={w} word={w} size={60} />)
              ) : (
                <SignArt word={x.sg} />
              )}
            </div>
            <h3>{x.t}</h3>
            {x.sub && <p>{x.sub}</p>}
            <div className="row">
              <Link className="btn ghost" to={br ? '/app/practice/braille' : '/app/practice/sign'}>
                Practice
              </Link>
              <button
                className="icon"
                aria-label="Favorite"
                onClick={() => toggleFav('item:' + key + x.k, name + ': ' + x.t)}
              >
                {isFav('item:' + key + x.k) ? '★' : '☆'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function Lesson() {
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
