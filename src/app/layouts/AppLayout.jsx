import {Link, NavLink, Outlet, useLocation} from 'react-router-dom';
import {Suspense, useEffect, useState} from 'react';
import {BackBtn} from '@/shared/components/BackButton.jsx';
import {Loading} from '@/shared/components/PageStates.jsx';
import {useApp} from '@/context/AppContext.jsx';

const NAV = [
  ['/app', '🏠', 'Dashboard', 1],
  ['/app/learn', '📚', 'Learn'],
  ['/app/translator', '⠃', 'Translator'],
  ['/app/dictionary', '🔎', 'Dictionary'],
  ['/app/communicate', '💬', 'Communicate'],
  ['/app/emergency', '🚨', 'Emergency'],
  ['/app/scenarios', '🎭', 'Scenarios'],
  ['/app/practice', '🎯', 'Practice'],
  ['/app/test', '📝', 'Daily Test'],
  ['/app/revision', '🔁', 'Revision'],
  ['/app/progress', '📈', 'Progress'],
  ['/app/planner', '🗓️', 'Planner'],
  ['/app/explore', '✨', 'Explore'],
  ['/app/library', '⭐', 'Library'],
  ['/app/profile', '👤', 'Profile'],
  ['/app/stats/achievements', '🏅', 'Achievements'],
  ['/app/notifications', '🔔', 'Notifications'],
  ['/app/settings', '⚙️', 'Settings'],
];

function AppLayout() {
  const {user, logout} = useApp();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  return (
    <div className="app">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <button
        className="burger"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      <nav className={'side' + (open ? ' open' : '')} aria-label="Learner">
        <Link to="/" className="logo">
          ⠃ SignBridge
        </Link>
        {NAV.map(([t, _emoji, l, end]) => (
          <NavLink key={t} to={t} end={!!end}>
            <i className="nd" />
            {l}
          </NavLink>
        ))}
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        <button className="btn ghost" onClick={logout}>
          Log out
        </button>
      </nav>
      <main id="main" className="main">
        <div key={loc.pathname} className="page">
          <BackBtn />
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
