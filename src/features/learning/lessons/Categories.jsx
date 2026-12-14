import {Link} from 'react-router-dom';
import {useApp} from '@/context/AppContext.jsx';

function Categories() {
  const {signs} = useApp();
  const c = {};
  signs.forEach((s) => (c[s.cat] = (c[s.cat] || 0) + 1));
  return (
    <>
      <h1>Learning Categories</h1>
      <div className="grid3">
        {Object.entries(c).map(([k, v]) => (
          <Link key={k} to="/app/dictionary" className="card lift">
            <h3>{k}</h3>
            <p>{v} signs</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Categories;
