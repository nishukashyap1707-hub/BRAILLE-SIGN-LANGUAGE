import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {EMERGENCY} from '@/shared/data/phrases.js';
import {SignArt} from '@/shared/components/SignGraphics.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Emergency() {
  const {speak} = useApp();
  return (
    <>
      <h1>Emergency Communication</h1>
      <p className="notice">
        ⚠️ Communication aid only. This website does <b>not</b> contact emergency services — call
        your local emergency number.
      </p>
      <div className="grid2">
        {EMERGENCY.map(([t, e, d]) => (
          <article key={t} className="card sos">
            <h2>{t}</h2>
            <Braille text={t} />
            <div className="row">
              <SignArt word={e} size={70} />
              <p>
                <b>Sign reference:</b> learn “{t.toLowerCase()}” in the Dictionary.
                <br />
                {d}
              </p>
            </div>
            <button className="btn big" onClick={() => speak(t.toLowerCase())}>
              🔊 Say it
            </button>
          </article>
        ))}
      </div>
    </>
  );
}

export default Emergency;
