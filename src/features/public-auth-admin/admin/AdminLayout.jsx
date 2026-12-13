import {NavLink, Outlet} from 'react-router-dom';
import {Suspense} from 'react';
import {BackBtn} from '@/shared/components/BackButton.jsx';
import {Loading} from '@/shared/components/PageStates.jsx';

function AdminLayout() {
  return (
    <div className="admin">
      <header className="top">
        <b>SignBridge Admin</b>
        <nav>
          {[
            ['/admin', 'Dashboard', 1],
            ['/admin/users', 'Users'],
            ['/admin/lessons', 'Lessons'],
            ['/admin/braille', 'Braille'],
            ['/admin/signs', 'Signs'],
            ['/admin/categories', 'Categories'],
            ['/admin/questions', 'Questions'],
            ['/admin/tests', 'Daily Tests'],
            ['/admin/resources', 'Resources'],
            ['/admin/activities', 'Activities'],
            ['/admin/reports', 'Reports'],
            ['/admin/settings', 'Settings'],
          ].map(([t, l, e]) => (
            <NavLink key={t} to={t} end={!!e}>
              {l}
            </NavLink>
          ))}
          <NavLink to="/app">← Learner app</NavLink>
        </nav>
      </header>
      <main className="main page">
        <BackBtn />
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

export default AdminLayout;
