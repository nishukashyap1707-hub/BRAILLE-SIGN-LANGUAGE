import {useEffect, useMemo, useState} from 'react';
import {Braille, Empty} from '@/shared/components.jsx';
import {fromBraille, toBraille} from '@/shared/utils.js';
import {useApp} from '@/context/AppContext.jsx';

// Reads saved translations; falls back to an empty list if the stored text is damaged.
function readSavedTranslations() {
  try {
    const saved = JSON.parse(localStorage.getItem('sb_trans') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Translator({start = 't2b'}) {
  const {toggleFav, toast, addHistory} = useApp();
  const [mode, setMode] = useState(start);
  const [inp, setInp] = useState('');
  const [hist, setHist] = useState(readSavedTranslations);
  useEffect(() => {
    localStorage.setItem('sb_trans', JSON.stringify(hist));
  }, [hist]);
  const out = useMemo(() => {
    if (!inp)
      return {
        v: '',
      };
    try {
      return {
        v: mode === 't2b' ? toBraille(inp) : fromBraille(inp),
      };
    } catch (e) {
      return {
        err: e.message,
      };
    }
  }, [inp, mode]);
  const save = () => {
    if (inp && out.v) {
      setHist((h) =>
        [
          {
            i: inp,
            o: out.v,
            m: mode,
          },
          ...h.filter((x) => x.i !== inp),
        ].slice(0, 8),
      );
      addHistory('Translation', inp);
    }
  };
  const ex =
    mode === 't2b'
      ? ['hello', 'I need water', 'room 12']
      : [toBraille('help'), toBraille('thank you')];
  return (
    <>
      <h1>Braille Translator</h1>
      <div className="tabs">
        <button
          className={mode === 't2b' ? 'on' : ''}
          onClick={() => {
            setMode('t2b');
            setInp('');
          }}
        >
          Text → Braille
        </button>
        <button
          className={mode === 'b2t' ? 'on' : ''}
          onClick={() => {
            setMode('b2t');
            setInp('');
          }}
        >
          Braille → Text
        </button>
      </div>
      <div className="grid2">
        <label className="glass">
          Input
          <textarea
            rows="5"
            value={inp}
            onChange={(e) => setInp(e.target.value)}
            onBlur={save}
            placeholder={mode === 't2b' ? 'Type text…' : 'Paste Unicode Braille…'}
          />
        </label>
        <div className="glass" aria-live="polite">
          <b>Output</b>
          {out.err ? (
            <p className="err">{out.err}</p>
          ) : mode === 't2b' ? (
            <Braille text={inp || ' '} />
          ) : (
            <p className="big">{out.v || '—'}</p>
          )}
        </div>
      </div>
      <div className="row">
        <button
          className="btn"
          onClick={() => {
            navigator.clipboard?.writeText(out.v || '');
            toast('Copied');
            save();
          }}
        >
          Copy
        </button>
        <button className="btn ghost" onClick={() => setInp('')}>
          Clear
        </button>
        <button
          className="btn ghost"
          onClick={() => {
            setMode(mode === 't2b' ? 'b2t' : 't2b');
            setInp(out.v || '');
          }}
        >
          ⇄ Swap
        </button>
        <button
          className="btn ghost"
          onClick={() => inp && toggleFav('tr:' + inp, 'Translation: ' + inp)}
        >
          ☆ Favorite
        </button>
      </div>
      <h3>Examples</h3>
      <div className="row">
        {ex.map((e) => (
          <button key={e} className="chip" onClick={() => setInp(e)}>
            {e}
          </button>
        ))}
      </div>
      <h3>History</h3>
      {hist.length ? (
        hist.map((h, i) => (
          <p key={i}>
            <button
              className="chip"
              onClick={() => {
                setMode(h.m);
                setInp(h.i);
              }}
            >
              {h.i}
            </button>{' '}
            → {h.o}
          </p>
        ))
      ) : (
        <Empty t="No translations yet" d="Type something and click away to save." />
      )}
    </>
  );
}

export default Translator;
