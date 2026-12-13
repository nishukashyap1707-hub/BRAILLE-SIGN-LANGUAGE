import {useEffect, useState} from 'react';

export function Ring({v, size = 110, label}) {
  const r = size / 2 - 9,
    c = 2 * Math.PI * r,
    [o, setO] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setO(v), 80);
    return () => clearTimeout(t);
  }, [v]);
  return (
    <div
      className="ring"
      style={{
        width: size,
        height: size,
      }}
      role="img"
      aria-label={`${label || 'Progress'} ${v}%`}
    >
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} className="rb" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          className="rf"
          strokeDasharray={c}
          strokeDashoffset={c - (c * Math.min(o, 100)) / 100}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <b>{v}%</b>
    </div>
  );
}

export function Bar({v, label}) {
  const [o, setO] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setO(v), 80);
    return () => clearTimeout(t);
  }, [v]);
  return (
    <div
      className="bar"
      role="progressbar"
      aria-valuenow={Math.round(v)}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label={label || 'progress'}
    >
      <span
        style={{
          width: o + '%',
        }}
      />
    </div>
  );
}

export function Counter({to}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let f, s;
    const step = (t) => {
      s = s || t;
      const k = Math.min((t - s) / 1200, 1);
      setN(Math.round(to * k));
      if (k < 1) f = requestAnimationFrame(step);
    };
    f = requestAnimationFrame(step);
    return () => cancelAnimationFrame(f);
  }, [to]);
  return <>{n.toLocaleString()}</>;
}
