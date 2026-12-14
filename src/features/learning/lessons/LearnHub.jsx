import {Link} from 'react-router-dom';
import Learn from '@/features/learning/lessons/Learn.jsx';
import {SignArt} from '@/shared/components/SignGraphics.jsx';

function LearnHub() {
  return (
    <>
      <h1>Learning Dashboard</h1>
      <div className="grid3">
        {[
          ['braille', 'Braille Learning', 'Alphabet, numbers, punctuation, words, phrases'],
          ['sign', 'Sign Language Learning', 'Alphabet, numbers, common signs, phrases'],
          ['cat', 'Learning Categories', 'Browse sign categories'],
        ].map(([k, t, d]) => (
          <Link
            key={k}
            to={k === 'cat' ? '/app/categories' : '/app/track/' + k}
            className="card lift"
          >
            <SignArt word={k} />
            <h3>{t}</h3>
            <p>{d}</p>
          </Link>
        ))}
      </div>
      <h2>All lessons</h2>
      <Learn />
    </>
  );
}

export default LearnHub;
