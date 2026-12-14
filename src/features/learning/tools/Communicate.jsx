import {useState} from 'react';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {PHRASES} from '@/shared/data/phrases.js';
import {useApp} from '@/context/AppContext.jsx';

function Communicate() {
  const {speak} = useApp();
  const [t, setT] = useState('');
  return (
    <>
      <h1>Communication Center</h1>
      <label className="glass">
        Type a message
        <textarea rows="3" value={t} onChange={(e) => setT(e.target.value)} />
      </label>
      <div className="grid2">
        <div className="glass">
          <b>Braille</b>
          <br />
          <Braille text={t || ' '} />
        </div>
        <div className="glass">
          <b>Text</b>
          <p className="big">{t || '—'}</p>
        </div>
      </div>
      <div className="row">
        <button className="btn big" onClick={() => t && speak(t)}>
          🔊 Speak
        </button>
        <button className="btn ghost big" onClick={() => setT('')}>
          Clear
        </button>
      </div>
      <h3>Useful phrases</h3>
      <div className="row">
        {PHRASES.map((x) => (
          <button key={x} className="chip big" onClick={() => setT(x)}>
            {x}
          </button>
        ))}
      </div>
    </>
  );
}

export default Communicate;
