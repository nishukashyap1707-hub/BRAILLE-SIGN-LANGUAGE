import {useMemo, useState} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {SignArt} from '@/shared/components/SignGraphics.jsx';
import {toBraille} from '@/shared/utils/braille.js';
import {useApp} from '@/context/AppContext.jsx';
import {BRAILLE_MAP} from '@/shared/utils/braille.js';

/* ---------- Flashcards ---------- */
function Flashcards() {
  const {p, upd, signs} = useApp();
  const [deck, setDeck] = useState('braille'),
    [only, setOnly] = useState(false),
    [i, setI] = useState(0),
    [flip, setFlip] = useState(false);
  const known = p.cards || [];
  const all = useMemo(
    () =>
      deck === 'braille'
        ? [...'abcdefghijklmnopqrstuvwxyz'].map((l) => ({
            id: 'b-' + l,
            k: l,
          }))
        : signs.map((s) => ({
            id: 's-' + s.id,
            s,
          })),
    [deck, signs],
  );
  const cards = only ? all.filter((c) => !known.includes(c.id)) : all,
    c = cards.length ? cards[i % cards.length] : null,
    kn = all.filter((x) => known.includes(x.id)).length;
  const move = (ok) => {
    const id = c.id;
    upd((x) => {
      const cur = x.cards || [];
      return {
        cards: ok ? (cur.includes(id) ? cur : [...cur, id]) : cur.filter((k) => k !== id),
      };
    });
    setFlip(false);
    setI(only && ok ? i : i + 1);
  };
  const sw = (k) => {
    setDeck(k);
    setI(0);
    setFlip(false);
  };
  return (
    <>
      <h1>Flashcards</h1>
      <div className="row">
        {[
          ['braille', '⠃ Braille'],
          ['signs', 'Signs'],
        ].map(([k, l]) => (
          <button
            key={k}
            className={'chip' + (deck === k ? ' on' : '')}
            aria-pressed={deck === k}
            onClick={() => sw(k)}
          >
            {l}
          </button>
        ))}
        <label>
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => {
              setOnly(e.target.checked);
              setI(0);
              setFlip(false);
            }}
          />{' '}
          Review only
        </label>
      </div>
      <p>
        {kn}/{all.length} cards known
      </p>
      <Bar v={(kn / all.length) * 100} label="Cards known" />
      {!c ? (
        <Empty e="🎉" t="All cards known!" d="Switch off “Review only” to see them again." />
      ) : (
        <>
          <button
            className={'fc-btn' + (flip ? ' on' : '')}
            onClick={() => setFlip(!flip)}
            aria-label="Flip card"
          >
            <span className="fc-in">
              <span className="fc-f">
                {c.k ? (
                  <Braille raw text={toBraille(c.k)} />
                ) : (
                  <SignArt word={c.s.word} size={120} />
                )}
                <small>Tap to flip</small>
              </span>
              <span className="fc-b">
                {c.k ? (
                  <>
                    <b className="big">{c.k.toUpperCase()}</b>
                    <span>Dots {BRAILLE_MAP[c.k].split('').join(' · ')}</span>
                  </>
                ) : (
                  <>
                    <b className="big">{c.s.word}</b>
                    <span>{c.s.meaning}</span>
                    <small>{c.s.ex}</small>
                  </>
                )}
              </span>
            </span>
          </button>
          <p className="center">
            Card {(i % cards.length) + 1} of {cards.length}
          </p>
          <div
            className="row"
            style={{
              justifyContent: 'center',
            }}
          >
            <button className="btn ghost" onClick={() => move(false)}>
              🔁 Review again
            </button>
            <button className="btn coral" onClick={() => move(true)}>
              ✅ I knew it
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Flashcards;
