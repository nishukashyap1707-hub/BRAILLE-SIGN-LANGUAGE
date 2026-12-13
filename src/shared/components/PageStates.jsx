export const Empty = ({e = '🫧', t, d, children}) => (
  <div className="state">
    <div className="emo">{e}</div>
    <h3>{t}</h3>
    <p>{d}</p>
    {children}
  </div>
);

export const Loading = () => (
  <div className="state" role="status">
    <div className="spin" />
    <p>Loading…</p>
  </div>
);

export const ErrorState = ({msg, retry}) => (
  <div className="state" role="alert">
    <div className="emo">⚠️</div>
    <h3>Something went wrong</h3>
    <p>{msg}</p>
    <button className="btn" onClick={retry}>
      Retry
    </button>
  </div>
);
