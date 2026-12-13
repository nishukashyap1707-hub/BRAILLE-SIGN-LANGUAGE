import {useLocation, useNavigate} from 'react-router-dom';

export function BackBtn() {
  const nav = useNavigate(),
    {pathname: p, key} = useLocation();
  if (['/', '/app', '/admin'].includes(p)) return null;
  return (
    <button
      className="back"
      onClick={() =>
        key !== 'default' ? nav(-1) : nav(p.split('/').slice(0, -1).join('/') || '/')
      }
    >
      ← Back
    </button>
  );
}
