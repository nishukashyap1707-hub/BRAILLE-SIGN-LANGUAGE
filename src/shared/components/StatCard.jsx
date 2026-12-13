export const Stat = ({e, n, l}) => (
  <div className="stat">
    <span>{e}</span>
    <b>{n}</b>
    <small>{l}</small>
  </div>
);

export const Diff = ({d}) => <span className={'pill ' + d}>{d}</span>;
