import {Link} from 'react-router-dom';

const TILES = [
  ['/app/challenge', '⚡', 'Daily Challenge', '60-second Braille speed round'],
  ['/app/stories', '📖', 'Story Mode', 'Real-life conversations'],
  ['/app/flashcards', '🗂️', 'Flashcards', 'Flip, learn, remember'],
  ['/app/leaderboard', '🏆', 'Leaderboard', 'Climb the ranks'],
  ['/app/checkin', '🌤️', 'Daily Check-in', 'Mood and goal for today'],
  ['/app/feedback', '💌', 'Feedback', 'Rate your experience'],
  ['/app/certificate', '🎓', 'Certificate', 'Earn your certificate'],
];

const Explore = () => (
  <>
    <h1>Explore</h1>
    <p className="lead">Extra ways to learn, play and stay motivated.</p>
    <div className="grid3">
      {TILES.map(([to, e, t, d]) => (
        <Link key={to} to={to} className="card xt">
          <span className="emo">{e}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </Link>
      ))}
    </div>
  </>
);

export default Explore;
