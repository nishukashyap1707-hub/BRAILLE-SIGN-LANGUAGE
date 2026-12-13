import {Link} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {toBraille} from '@/shared/utils/braille.js';
import {useApp} from '@/context/AppContext.jsx';
import {addToHistory} from '@/shared/utils/progress.js';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

const WORDS = [
  'cab',
  'bad',
  'face',
  'head',
  'dad',
  'bee',
  'age',
  'fig',
  'hi',
  'jade',
  'deaf',
  'bead',
  'hand',
  'sign',
  'love',
  'dig',
  'ice',
  'hid',
  'fed',
  'ache',
  'beach',
  'chef',
  'bike',
];

function Challenge() {
  const {upd, toast} = useApp();
  const [best, setBest] = useLocalStorage('sb_best', 0);
  const [st, setSt] = useState('idle'),
    [left, setLeft] = useState(60),
    [score, setScore] = useState(0),
    [w, setW] = useState(''),
    [v, setV] = useState(''),
    [bad, setBad] = useState(false);
  const pick = () => {
    let n;
    do {
      n = WORDS[Math.floor(Math.random() * WORDS.length)];
    } while (n === w);
    setW(n);
    setV('');
  };
  const start = () => {
    setScore(0);
    setLeft(60);
    pick();
    setSt('play');
  };
  useEffect(() => {
    if (st !== 'play') return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [st]);
  useEffect(() => {
    if (st === 'play' && left <= 0) {
      const xp = score * 3;
      setSt('over');
      if (score > best) setBest(score);
      upd((x) => ({
        xp: x.xp + xp,
        hist: addToHistory(x, 'Practice', 'Daily Challenge: ' + score + ' words'),
      }));
      toast('⚡ Challenge done +' + xp + ' XP');
    }
  }, [left, st]);
  const go = (e) => {
    e.preventDefault();
    if (v.trim().toLowerCase() === w) {
      setScore(score + 1);
      pick();
    } else {
      setBad(true);
      setTimeout(() => setBad(false), 400);
    }
  };
  return (
    <>
      <h1>Daily Challenge</h1>
      {st === 'idle' && (
        <div className="glass center">
          <span className="emo">⚡</span>
          <h2>60-second Braille speed round</h2>
          <p>Read the Braille word and type it. Each correct word gives +3 XP.</p>
          <p>
            Best score: <b>{best}</b>
          </p>
          <button className="btn big" onClick={start}>
            Start challenge
          </button>
        </div>
      )}
      {st === 'play' && (
        <div className="glass center">
          <div className="row between">
            <b>Score {score}</b>
            <b className={'timer' + (left < 10 ? ' low' : '')}>{left}s</b>
          </div>
          <Bar v={(left / 60) * 100} label="Time left" />
          <div className="ch-word">
            <Braille raw text={toBraille(w)} />
          </div>
          <form className={'ch-in' + (bad ? ' shake' : '')} onSubmit={go}>
            <input
              autoFocus
              aria-label="Type the word"
              value={v}
              onChange={(e) => setV(e.target.value)}
              placeholder="Type the word…"
              autoComplete="off"
            />
            <button className="btn">Check</button>
          </form>
        </div>
      )}
      {st === 'over' && (
        <div className="glass center">
          <span className="emo">🏁</span>
          <h2>Time is up!</h2>
          <p className="big">
            {score} words · +{score * 3} XP
          </p>
          <p>
            Best score: <b>{Math.max(best, score)}</b>
          </p>
          <div
            className="row"
            style={{
              justifyContent: 'center',
            }}
          >
            <button className="btn big" onClick={start}>
              Play again
            </button>
            <Link className="btn ghost" to="/app/explore">
              Explore
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Challenge;
