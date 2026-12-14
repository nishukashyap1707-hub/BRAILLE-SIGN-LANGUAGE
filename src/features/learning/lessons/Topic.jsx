import {Link, useParams} from 'react-router-dom';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {PHRASES} from '@/shared/data/phrases.js';
import {SignArt} from '@/shared/components/SignGraphics.jsx';
import {TR} from '@/features/learning/lessons/trackData.js';
import {useApp} from '@/context/AppContext.jsx';
import {BRAILLE_MAP} from '@/shared/utils/braille.js';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

const DIGITS = '1234567890'.split('');

function Topic() {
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

export default Topic;
