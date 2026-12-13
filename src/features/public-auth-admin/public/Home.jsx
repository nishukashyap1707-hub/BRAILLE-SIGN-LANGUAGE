import {Link} from 'react-router-dom';
import {useState} from 'react';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {Counter} from '@/shared/components/ProgressVisuals.jsx';
import {Diff, Stat} from '@/shared/components/StatCard.jsx';
import {ErrorState, Loading} from '@/shared/components/PageStates.jsx';
import {Hand} from '@/shared/components/SignGraphics.jsx';
import {Reveal} from '@/shared/components/Reveal.jsx';
import {Vis} from '@/shared/components/SignVisual.jsx';
import {useApp} from '@/context/AppContext.jsx';
import {useFetch} from '@/shared/hooks/useFetch.js';
import Popups from '@/app/popups/Popups.jsx';

/* ---------- public ---------- */
function Helix() {
  const d = [];
  for (let i = 0; i < 44; i++) {
    const y = Math.sin(i * 0.33) * 95,
      x = 10 + i * 13;
    d.push(
      <g key={i}>
        <line x1={x} y1={200 + y} x2={x} y2={200 - y} className="hl" />
        <circle
          cx={x}
          cy={200 + y}
          r="5"
          className="hd a"
          style={{
            animationDelay: i * 90 + 'ms',
          }}
        />
        <circle
          cx={x}
          cy={200 - y}
          r="5"
          className="hd b"
          style={{
            animationDelay: i * 90 + 'ms',
          }}
        />
      </g>,
    );
  }
  return (
    <svg className="helix" viewBox="0 0 590 400" aria-hidden="true">
      {d}
    </svg>
  );
}

function Preview() {
  const [t, setT] = useState('hello');
  return (
    <div className="glass">
      <label>
        Your word
        <input value={t} maxLength={12} onChange={(e) => setT(e.target.value)} />
      </label>
      <Braille text={t || ' '} />
    </div>
  );
}

function Home() {
  const [s, retry] = useFetch('/data/stats.json');
  const {lessons} = useApp();
  return (
    <>
      <Popups />
      <section className="hero2">
        <Helix />
        <div className="h-left">
          <span className="tag">Accessibility learning platform</span>
          <h1>Break Communication Barriers.</h1>
          <p>
            SignBridge helps people learn Braille and Sign Language while building practical
            communication skills for school, hospitals, travel and everyday life.
          </p>
          <div className="row">
            <Link className="btn big" to="/register">
              Start Learning
            </Link>
            <Link className="btn ghost big" to="/app/communicate">
              Explore Communication Tools
            </Link>
          </div>
          <div className="orb">
            <small>Braille letters to master</small>
            <b>
              <Counter to={26} />
            </b>
          </div>
        </div>
        <div className="h-right">
          <Link className="hcard dark" to="/app/test">
            <h3>Daily Test</h3>
            <small>10 questions · 15 min</small>
            <span className="go">→</span>
          </Link>
          <Link className="hcard rose" to="/app/revision">
            <h3>Your Insights</h3>
            <span className="pillw">Find weak topics →</span>
          </Link>
          <Link className="hcard tea" to="/app/planner">
            <h3>Action Plan</h3>
            <small>Daily goals</small>
          </Link>
        </div>
      </section>
      <section className="sec">
        <Reveal className="stats">
          {s.st === 'loading' ? (
            <Loading />
          ) : s.st === 'err' ? (
            <ErrorState msg={s.e} retry={retry} />
          ) : s.st === 'empty' ? (
            <p>No statistics available yet.</p>
          ) : (
            <>
              <Stat e="🎓" n={<Counter to={s.d.learners} />} l="Learners" />
              <Stat e="📚" n={<Counter to={s.d.lessons} />} l="Lessons" />
              <Stat e={<Hand />} n={<Counter to={s.d.signs} />} l="Signs" />
              <Stat e="📝" n={<Counter to={s.d.tests} />} l="Tests taken" />
            </>
          )}
        </Reveal>
      </section>
      <section className="sec split">
        <Reveal>
          <h2>Why accessibility matters</h2>
          <p className="lead">
            Millions of people rely on Braille or sign language every day. When a hospital, school
            or station cannot communicate with them, they lose independence and safety.
          </p>
        </Reveal>
        <Reveal className="stack">
          <div className="glass">👁️ Braille gives independence in reading</div>
          <div className="glass">👂 Sign language gives a voice to the Deaf</div>
          <div className="glass">🤝 Small skills build inclusive communities</div>
        </Reveal>
      </section>
      <section className="sec">
        <h2>Learning paths</h2>
        <div className="grid2">
          <Reveal>
            <Link to="/app/learn" className="path p1">
              <Braille text="braille" />
              <h3>Braille</h3>
              <p>Alphabet → Numbers → Punctuation → Words → Sentences</p>
            </Link>
          </Reveal>
          <Reveal>
            <Link to="/app/learn" className="path p2">
              <span className="emo">
                <Hand s="1em" />
              </span>
              <h3>Sign Language</h3>
              <p>Alphabet · Greetings · Family · Hospital · Emergency</p>
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="sec dark">
        <h2>Real-life communication problems</h2>
        <div className="grid3">
          {[
            ['🏥', 'Explaining pain to a doctor'],
            ['🚆', 'Finding the right platform'],
            ['🍽️', 'Ordering water or food'],
            ['🚑', 'Asking for an ambulance'],
          ].map(([e, t]) => (
            <Reveal key={t}>
              <div className="glass">
                {e}
                <p>{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link className="btn coral" to="/app/scenarios">
          Try a scenario
        </Link>
      </section>
      <section className="sec">
        <h2>How SignBridge works</h2>
        <div className="journey">
          {['Learn', 'Practice', 'Test', 'Analyze', 'Revise', 'Improve'].map((t, i) => (
            <Reveal key={t}>
              <div className="step">
                <b>{i + 1}</b>
                {t}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec">
        <h2>Featured lessons</h2>
        <div className="grid3">
          {lessons.slice(0, 3).map((l) => (
            <Reveal key={l.id}>
              <Link to="/login" className="card lift">
                <div className="vis">
                  <Vis l={l} />
                </div>
                <h3>{l.title}</h3>
                <Diff d={l.diff} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec split">
        <Reveal>
          <h2>Interactive preview</h2>
          <p className="lead">Type a word and see it in Braille instantly.</p>
          <Preview />
        </Reveal>
        <Reveal className="stack">
          <div className="glass">⚡ Earn XP for lessons, practice and tests</div>
          <div className="glass">🏅 Unlock badges and level up</div>
          <div className="glass">📈 See weak topics with clear rules</div>
        </Reveal>
      </section>
      <section className="sec">
        <h2>What learners say</h2>
        <div className="grid3">
          {[
            ['Priya', 'Practising hospital phrases made me confident.'],
            ['Arjun', 'The daily test shows exactly what to revise.'],
            ['Meera', 'Finally a simple way to learn Braille.'],
          ].map(([n, t]) => (
            <Reveal key={n}>
              <div className="card">
                <p>“{t}”</p>
                <b>— {n}, demo testimonial</b>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec faq">
        <h2>FAQ</h2>
        {[
          ['Is it free?', 'Yes, this demo runs fully in your browser.'],
          [
            'Does it contact emergency services?',
            'No. Emergency cards are a communication aid only.',
          ],
          ['Where is my progress saved?', 'In your browser’s localStorage.'],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <section className="cta">
        <h2>Ready to bridge the gap?</h2>
        <Link className="btn big coral" to="/register">
          Create free account
        </Link>
      </section>
    </>
  );
}

export default Home;
