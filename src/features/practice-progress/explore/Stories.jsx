import {useMemo, useState} from 'react';
import {useApp} from '@/context/AppContext.jsx';
import {addToHistory} from '@/shared/utils/progress.js';
import {shuffle} from '@/shared/utils/progress.js';

const STORIES = [
  {
    id: 'hospital',
    e: '🏥',
    t: 'At the Hospital',
    steps: [
      {
        s: 'The receptionist asks: "How can I help you?"',
        o: ['I need to see a doctor.', 'Where is the school?', 'I want a book.'],
        a: 0,
        tip: 'Use the sign for "doctor".',
      },
      {
        s: 'The nurse asks: "Where does it hurt?"',
        o: ['I have pain in my head.', 'I am lost.', 'Goodbye, see you tomorrow.'],
        a: 0,
        tip: 'Show "pain" and point to the spot.',
      },
      {
        s: 'The doctor gives you medicine. What do you say?',
        o: ['Thank you very much.', 'Call an ambulance.', 'I want some food.'],
        a: 0,
        tip: '"Thanks" is a polite closing sign.',
      },
    ],
  },
  {
    id: 'shop',
    e: '🛒',
    t: 'At the Shop',
    steps: [
      {
        s: 'The shopkeeper smiles and waves at you.',
        o: ['Hello, nice to meet you.', 'I have pain.', 'Call the doctor.'],
        a: 0,
        tip: 'Start with a friendly greeting.',
      },
      {
        s: 'You are thirsty. What do you ask for?',
        o: ['I need water, please.', 'Where is the hospital?', 'Open the book.'],
        a: 0,
        tip: 'Combine "water" and "please".',
      },
      {
        s: 'You have paid. How do you finish?',
        o: ['Thank you, goodbye.', 'I am lost.', 'Please help me.'],
        a: 0,
        tip: 'Thank them, then say goodbye.',
      },
    ],
  },
  {
    id: 'school',
    e: '🏫',
    t: 'First Day at School',
    steps: [
      {
        s: 'The teacher says: "Welcome! Please sit down."',
        o: ['Thank you.', 'Call an ambulance.', 'I want to go home.'],
        a: 0,
        tip: 'A polite reply is best.',
      },
      {
        s: 'You did not understand the lesson.',
        o: ['Sorry, I did not understand.', 'Goodbye.', 'I need my medicine.'],
        a: 0,
        tip: 'Use "sorry" and ask again.',
      },
      {
        s: 'The teacher asks you to open the book.',
        o: ['Okay, I will open the book.', 'Where is the station?', 'I am hungry.'],
        a: 0,
        tip: 'Follow the request calmly.',
      },
    ],
  },
];

function Play({s, onExit}) {
  const {upd, toast} = useApp();
  const [i, setI] = useState(0),
    [pick, setPick] = useState(null),
    [score, setScore] = useState(0),
    [end, setEnd] = useState(false);
  const st = s.steps[i],
    opts = useMemo(
      () =>
        shuffle(
          st.o.map((t, k) => ({
            t,
            ok: k === st.a,
          })),
        ),
      [s, i],
    );
  const choose = (o) => {
    if (pick) return;
    setPick(o);
    if (o.ok) setScore((x) => x + 1);
  };
  const next = () => {
    if (i + 1 < s.steps.length) {
      setI(i + 1);
      setPick(null);
      return;
    }
    const xp = score * 5;
    upd((x) => ({
      xp: x.xp + xp,
      hist: addToHistory(
        x,
        'Practice',
        'Story: ' + s.t + ' (' + score + '/' + s.steps.length + ')',
      ),
    }));
    toast('📖 Story finished +' + xp + ' XP');
    setEnd(true);
  };
  if (end)
    return (
      <div className="glass center">
        <span className="emo">{s.e}</span>
        <h2>Story complete!</h2>
        <p className="big">
          {score}/{s.steps.length} correct · +{score * 5} XP
        </p>
        <div
          className="row"
          style={{
            justifyContent: 'center',
          }}
        >
          <button className="btn" onClick={onExit}>
            More stories
          </button>
        </div>
      </div>
    );
  return (
    <div className="glass">
      <div className="row between">
        <b>
          {s.e} {s.t}
        </b>
        <span className="dots" aria-label={`Step ${i + 1} of ${s.steps.length}`}>
          {s.steps.map((_, k) => (
            <i key={k} className={k <= i ? 'on' : ''} />
          ))}
        </span>
      </div>
      <div className="speech">{st.s}</div>
      <p>How do you reply?</p>
      {opts.map((o) => (
        <button
          key={o.t}
          className={'story-opt' + (pick ? (o.ok ? ' ok' : pick === o ? ' no' : '') : '')}
          disabled={!!pick}
          onClick={() => choose(o)}
        >
          {o.t}
        </button>
      ))}
      {pick && (
        <div className="notice" role="status">
          {pick.ok ? '✅ Great choice! ' : '❌ Not quite. '}
          {st.tip}
        </div>
      )}
      {pick && (
        <button className="btn coral" onClick={next}>
          {i + 1 < s.steps.length ? 'Next →' : 'Finish'}
        </button>
      )}
    </div>
  );
}

function Stories() {
  const [s, setS] = useState(null);
  return (
    <>
      <h1>Story Mode</h1>
      {s ? (
        <Play s={s} onExit={() => setS(null)} />
      ) : (
        <>
          <p className="lead">Pick a real-life situation and choose the best reply.</p>
          <div className="grid3">
            {STORIES.map((x) => (
              <button key={x.id} className="card xt" onClick={() => setS(x)}>
                <span className="emo">{x.e}</span>
                <h3>{x.t}</h3>
                <p>
                  {x.steps.length} steps · up to +{x.steps.length * 5} XP
                </p>
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Stories;
