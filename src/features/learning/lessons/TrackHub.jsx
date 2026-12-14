import {Link, useParams} from 'react-router-dom';
import {Empty} from '@/shared/components/PageStates.jsx';
import {TR} from '@/features/learning/lessons/trackData.js';

function TrackHub() {
  const {track} = useParams();
  const l = TR[track];
  if (!l) return <Empty t="Unknown track" d="Pick Braille or Sign." />;
  return (
    <>
      <h1>{track === 'braille' ? 'Braille Learning' : 'Sign Language Learning'}</h1>
      <div className="grid3">
        {l.map(([k, t]) => (
          <Link key={k} to={'/app/topic/' + k} className="card lift">
            <h3>{t}</h3>
            <p>Open topic →</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default TrackHub;
