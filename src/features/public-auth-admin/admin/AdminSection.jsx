import {useParams} from 'react-router-dom';
import {AdminSettings} from '@/features/public-auth-admin/admin/AdminSettings.jsx';
import {CFG, LSC} from '@/features/public-auth-admin/admin/adminConfig.js';
import Crud from '@/features/public-auth-admin/admin/Crud.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {Stat} from '@/shared/components/StatCard.jsx';
import {Users} from '@/features/public-auth-admin/admin/Users.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {StoredCrud} from '@/features/public-auth-admin/admin/StoredCrud.jsx';

function AdminSection() {
  const {section} = useParams();
  const a = useApp();
  if (section === 'lessons')
    return (
      <Crud
        key="l"
        title="Lessons"
        rows={a.lessons}
        setRows={a.setLessons}
        cfg={CFG.lessons}
        pre="l"
      />
    );
  if (section === 'signs')
    return (
      <Crud key="s" title="Signs" rows={a.signs} setRows={a.setSigns} cfg={CFG.signs} pre="s" />
    );
  if (LSC[section]) {
    const [t, init, cfg] = LSC[section];
    return (
      <StoredCrud
        key={section}
        k={'sb_a_' + section}
        title={t}
        init={init}
        cfg={cfg}
        pre={section[0]}
      />
    );
  }
  if (section === 'settings') return <AdminSettings />;
  if (section === 'categories') {
    const c = {};
    a.signs.forEach((s) => (c[s.cat] = (c[s.cat] || 0) + 1));
    return (
      <>
        <h1>Categories</h1>
        {Object.entries(c).map(([k, v]) => (
          <p key={k} className="card row between">
            {k}
            <b>{v} signs</b>
          </p>
        ))}
      </>
    );
  }
  if (section === 'users') return <Users />;
  if (section === 'reports') {
    const {p} = a;
    return (
      <>
        <h1>Reports</h1>
        <div className="bento">
          <Stat e="📝" n={p.tests.length} l="Tests taken" />
          <Stat e="✅" n={p.done.length} l="Lessons completed" />
          <Stat e="⚡" n={p.xp} l="XP earned" />
        </div>
      </>
    );
  }
  return <Empty t="Section not found" d="Choose a tab above." />;
}

export default AdminSection;
