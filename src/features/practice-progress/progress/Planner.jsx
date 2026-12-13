import {useState} from 'react';
import {Bar} from '@/shared/components/ProgressVisuals.jsx';
import {today} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

const DEF = [
  'Complete a Braille lesson',
  'Practice 10 signs',
  'Take the Daily Test',
  'Revise a weak topic',
];

function Planner() {
  const {p, upd, toast} = useApp();
  const [n, setN] = useState('');
  const items =
    p.plan?.date === today()
      ? p.plan.items
      : DEF.map((t) => ({
          t,
          done: false,
        }));
  const save = (it) =>
    upd(() => ({
      plan: {
        date: today(),
        items: it,
      },
    }));
  return (
    <>
      <h1>Learning Planner</h1>
      <h3>Today</h3>
      <ul className="plan">
        {items.map((x, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={x.done}
                onChange={() => {
                  save(
                    items.map((y, k) =>
                      k === i
                        ? {
                            ...y,
                            done: !y.done,
                          }
                        : y,
                    ),
                  );
                  if (!x.done) toast('✓ Task done');
                }}
              />{' '}
              <span className={x.done ? 'strike' : ''}>{x.t}</span>
            </label>
            <button
              className="icon"
              aria-label="Delete task"
              onClick={() => save(items.filter((_, k) => k !== i))}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      <Bar
        v={items.length ? (items.filter((x) => x.done).length / items.length) * 100 : 0}
        label="Plan progress"
      />
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          if (n.trim()) {
            save([
              ...items,
              {
                t: n.trim(),
                done: false,
              },
            ]);
            setN('');
          }
        }}
      >
        <input
          aria-label="New task"
          value={n}
          onChange={(e) => setN(e.target.value)}
          placeholder="Add a task"
        />
        <button className="btn">Add</button>
      </form>
    </>
  );
}

export default Planner;
