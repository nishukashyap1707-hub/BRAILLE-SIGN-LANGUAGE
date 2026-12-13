import {Hand} from '@/shared/components/SignGraphics.jsx';
import {Stat} from '@/shared/components/StatCard.jsx';
import {useApp} from '@/context/AppContext.jsx';

function AdminHome() {
  const {lessons, signs} = useApp();
  return (
    <>
      <h1>Admin Dashboard</h1>
      <div className="bento">
        <Stat e="📚" n={lessons.length} l="Lessons" />
        <Stat e={<Hand />} n={signs.length} l="Signs" />
        <Stat e="🗂️" n={new Set(signs.map((s) => s.cat)).size} l="Categories" />
      </div>
      <p>Use the tabs above to create, edit and delete content. Data is saved in localStorage.</p>
    </>
  );
}

export default AdminHome;
