import {useNavigate} from 'react-router-dom';
import {useState} from 'react';
import Quiz from '@/features/practice-progress/practice/Quiz.jsx';
import {gen} from '@/shared/data/quizGenerator.js';
import {today} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

function DailyTest() {
  const {recordTest, signs} = useApp();
  const nav = useNavigate();
  const [qs, setQs] = useState(null);
  if (!qs)
    return (
      <div className="glass center">
        <h1>Daily Test</h1>
        <p className="big">10 Questions · 15 Minutes</p>
        <button className="btn big" onClick={() => setQs(gen('mix', 10, signs))}>
          Start test
        </button>
      </div>
    );
  return (
    <Quiz
      qs={qs}
      limit={900}
      onDone={(items, secs, detail) => {
        recordTest({
          date: today(),
          score: items.filter((x) => x[1]).length,
          total: items.length,
          secs,
          items,
          detail,
        });
        nav('/app/result');
      }}
    />
  );
}

export default DailyTest;
