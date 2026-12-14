import {useCallback, useEffect, useState} from 'react';

// Reads JSON from a URL using async/await.
// Throws an Error with a friendly message for network failures, HTTP errors and invalid JSON.
export async function fetchJson(url, {signal, notFoundIsEmpty = false} = {}) {
  let response;
  try {
    response = await fetch(url, {signal});
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Network error: please check your internet connection.');
  }
  if (response.status === 404 && notFoundIsEmpty) return null; // "nothing found" is not a failure
  if (!response.ok) throw new Error('HTTP ' + response.status);
  try {
    return await response.json();
  } catch {
    throw new Error('The server sent data that could not be read.');
  }
}

export const isEmptyData = (data) =>
  data == null ||
  (Array.isArray(data) && data.length === 0) ||
  (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0);

// Returns [state, retry]. state.st is one of: 'loading' | 'ok' | 'empty' | 'err'
// (state.d holds the data, state.e holds the error message).
export function useFetch(url, {notFoundIsEmpty = false} = {}) {
  const [state, setState] = useState({st: 'loading'});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // AbortController cancels the request when the page closes or the url changes (no race conditions)
    const controller = new AbortController();
    async function load() {
      setState({st: 'loading'});
      try {
        const data = await fetchJson(url, {signal: controller.signal, notFoundIsEmpty});
        setState(isEmptyData(data) ? {st: 'empty', d: data} : {st: 'ok', d: data});
      } catch (error) {
        if (error.name !== 'AbortError') setState({st: 'err', e: error.message});
      }
    }
    load();
    return () => controller.abort();
  }, [url, attempt, notFoundIsEmpty]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return [state, retry];
}
