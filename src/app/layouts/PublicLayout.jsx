import {Link, NavLink, Outlet} from 'react-router-dom';
import {Suspense} from 'react';
import {BackBtn} from '@/shared/components/BackButton.jsx';
import {Loading} from '@/shared/components/PageStates.jsx';
import {useApp} from '@/context/AppContext.jsx';

/* ---------- layouts ---------- */
function PublicLayout() {
  const {user} = useApp();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <Link to="/" className="logo">
          ⠃ SignBridge
        </Link>
        <nav aria-label="Public">
          {[
            ['/about', 'About'],
            ['/awareness', 'Awareness'],
            ['/resources', 'Resources'],
            ['/faq', 'FAQ'],
            ['/contact', 'Contact'],
          ].map(([t, l]) => (
            <NavLink key={t} to={t}>
              {l}
            </NavLink>
          ))}
        </nav>
        <div>
          {user ? (
            <Link className="btn" to="/app">
              Dashboard
            </Link>
          ) : (
            <>
              <Link className="btn ghost" to="/login">
                Log in
              </Link>{' '}
              <Link className="btn" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </header>
      <main id="main">
        <BackBtn />
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="foot">
        <div>
          <b>⠃ SignBridge</b>
          <p>Learn · Practice · Test · Analyze · Revise · Improve</p>
        </div>
        <p>
          Built with React, Vite, React Router &amp; CSS. A communication aid — not an emergency
          service.
        </p>
      </footer>
    </>
  );
}

export default PublicLayout;
