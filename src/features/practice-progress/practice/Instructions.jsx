import {Link} from 'react-router-dom';

const Instructions = () => (
  <div className="glass center">
    <h1>Test Instructions</h1>
    <ul
      style={{
        textAlign: 'left',
        maxWidth: 480,
        margin: 'auto',
      }}
    >
      <li>10 mixed questions, 15 minutes.</li>
      <li>You can move between questions and change answers.</li>
      <li>The test submits automatically when the timer ends.</li>
      <li>Results show weak topics and revision advice.</li>
    </ul>
    <Link className="btn big" to="/app/test">
      Begin test
    </Link>
  </div>
);

export default Instructions;
