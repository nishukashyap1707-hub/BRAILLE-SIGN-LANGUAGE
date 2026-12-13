import {useEffect, useState} from 'react';

export function useLocalStorage(k, d) {
  const [v, s] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  });
  useEffect(() => {
    localStorage.setItem(k, JSON.stringify(v));
  }, [k, v]);
  return [v, s];
}
