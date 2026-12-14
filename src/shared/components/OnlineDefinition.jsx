import {useState} from 'react';
import {ErrorState, Loading} from '@/shared/components/PageStates.jsx';
import {useFetch} from '@/shared/hooks/useFetch.js';

const DICTIONARY_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

// Shows a definition from the free Dictionary API: loading, success, empty, error (+retry).
export function Def({word}) {
  const [state, retry] = useFetch(DICTIONARY_URL + encodeURIComponent(word), {
    notFoundIsEmpty: true,
  });
  if (state.st === 'loading') return <Loading />;
  if (state.st === 'err')
    return (
      <ErrorState msg={'Could not reach the online dictionary (' + state.e + ').'} retry={retry} />
    );
  const meaning = Array.isArray(state.d) ? state.d[0]?.meanings?.[0] : undefined;
  const definition = meaning?.definitions?.[0]?.definition;
  if (state.st === 'empty' || !definition)
    return <p role="status">No online definition found for “{word}”.</p>;
  return (
    <p>
      <b>{meaning.partOfSpeech}:</b> {definition}
    </p>
  );
}

export function OnlineDef({word}) {
  const [go, setGo] = useState(false);
  return go ? (
    <Def word={word} />
  ) : (
    <button className="btn ghost" onClick={() => setGo(true)}>
      🌐 Online definition (free API)
    </button>
  );
}
