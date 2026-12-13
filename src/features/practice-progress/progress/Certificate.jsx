import {useState} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Empty} from '@/shared/components/PageStates.jsx';
import {levelOf} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

/* ---------- Certificate ---------- */
function Certificate() {
  const {p, lessons, user} = useApp();
  const [pre, setPre] = useState(false);
  const ok = lessons.length > 0 && p.done.length >= lessons.length,
    name = user ? user.name : 'Learner';
  if (!ok && !pre)
    return (
      <Empty
        e="🎓"
        t="Certificate locked"
        d={`Complete all lessons to earn it (${p.done.length}/${lessons.length}).`}
      >
        <Bar
          v={lessons.length ? (p.done.length / lessons.length) * 100 : 0}
          label="Lessons completed"
        />
        <br />
        <button className="btn ghost" onClick={() => setPre(true)}>
          Preview design
        </button>
      </Empty>
    );
  return (
    <>
      <div className="row noprint">
        <h1
          style={{
            margin: 0,
          }}
        >
          Certificate
        </h1>
        {ok ? (
          <button className="btn" onClick={() => window.print()}>
            🖨️ Print / Save as PDF
          </button>
        ) : (
          <button className="btn ghost" onClick={() => setPre(false)}>
            Close preview
          </button>
        )}
      </div>
      <div className="cert">
        {!ok && (
          <div className="wm" aria-hidden="true">
            PREVIEW
          </div>
        )}
        <b className="logo2">⠃ SignBridge</b>
        <h2>Certificate of Completion</h2>
        <p>This certificate is proudly presented to</p>
        <h1>{name}</h1>
        <div>
          <Braille text={name} />
        </div>
        <p>
          for completing the Braille &amp; Sign Language learning path with <b>{p.xp} XP</b> as a{' '}
          <b>{levelOf(p.xp).name}</b>.
        </p>
        <div className="cert-foot">
          <span>
            {new Date().toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
            <small>Date</small>
          </span>
          <span>
            SignBridge Team<small>Issued by</small>
          </span>
        </div>
      </div>
    </>
  );
}

export default Certificate;
