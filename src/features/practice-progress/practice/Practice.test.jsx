import {describe, expect, it} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Route, Routes} from 'react-router-dom';
import Practice from './Practice.jsx';
import {learner, renderApp} from '@/test/renderApp.jsx';

describe('Practice submission (integration: Practice + Quiz + progress)', () => {
  it('plays a 5-question True/False round, shows the score and saves XP and history', async () => {
    renderApp(
      <Routes>
        <Route path="/app/practice/:mode" element={<Practice />} />
      </Routes>,
      {route: '/app/practice/tf', user: learner},
    );
    for (let i = 1; i <= 5; i++) {
      expect(await screen.findByText(`Question ${i}/5`)).toBeInTheDocument();
      await userEvent.click(screen.getByRole('button', {name: 'True'}));
      if (i < 5) await userEvent.click(screen.getByRole('button', {name: /Next/}));
    }
    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));
    const score = await screen.findByRole('heading', {name: /Score \d\/5/});
    const correct = Number(score.textContent.match(/Score (\d)/)[1]);
    const saved = JSON.parse(localStorage.getItem('sb_progress'));
    expect(saved.xp).toBe(correct * 2); // 2 XP for every correct answer
    expect(saved.hist[0]).toMatchObject({type: 'Practice', text: `tf: ${correct}/5`});
  });
});
