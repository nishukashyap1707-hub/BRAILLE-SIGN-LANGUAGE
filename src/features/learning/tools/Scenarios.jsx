import {Link} from 'react-router-dom';
import {SCENARIOS} from '@/shared/data/scenarios.js';
import {SignArt} from '@/shared/components/SignGraphics.jsx';

function Scenarios() {
  return (
    <>
      <h1>Real-Life Scenarios</h1>
      <div className="grid3">
        {SCENARIOS.map((s) => (
          <Link key={s.id} to={'/app/scenarios/' + s.id} className="card lift">
            <SignArt word={s.sign} />
            <h3>{s.name}</h3>
            <p>{s.sit}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Scenarios;
