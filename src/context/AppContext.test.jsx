import {describe, expect, it} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {useApp} from './AppContext.jsx';
import {renderApp} from '@/test/renderApp.jsx';

function Probe() {
  const {p, lessons, complete, recordTest, practiceDone, toggleFav, isFav} = useApp();
  return (
    <>
      <p data-testid="xp">{p.xp}</p>
      <p data-testid="done">{p.done.length}</p>
      <p data-testid="fav">{String(isFav('k1'))}</p>
      <button onClick={() => complete(lessons[0])}>complete</button>
      <button onClick={() => recordTest({score: 4, total: 5, items: []})}>test</button>
      <button onClick={() => practiceDone(3, 5, 'b2t')}>practice</button>
      <button onClick={() => toggleFav('k1', 'Item 1')}>fav</button>
    </>
  );
}
const saved = () => JSON.parse(localStorage.getItem('sb_progress'));

describe('Learner progress (AppContext)', () => {
  it('starts with 0 XP', () => {
    renderApp(<Probe />);
    expect(screen.getByTestId('xp')).toHaveTextContent('0');
  });
  it('completing a lesson gives 20 XP only once', async () => {
    renderApp(<Probe />);
    await userEvent.click(screen.getByText('complete'));
    await userEvent.click(screen.getByText('complete'));
    expect(screen.getByTestId('xp')).toHaveTextContent('20');
    expect(screen.getByTestId('done')).toHaveTextContent('1');
  });
  it('a test gives score x 5 + 10 XP and is saved in the history', async () => {
    renderApp(<Probe />);
    await userEvent.click(screen.getByText('test'));
    expect(screen.getByTestId('xp')).toHaveTextContent('30');
    expect(saved().tests).toHaveLength(1);
    expect(saved().hist[0]).toMatchObject({type: 'Test', text: 'Daily test 4/5'});
  });
  it('practice gives 2 XP per correct answer', async () => {
    renderApp(<Probe />);
    await userEvent.click(screen.getByText('practice'));
    expect(screen.getByTestId('xp')).toHaveTextContent('6');
  });
  it('favorites can be added and removed', async () => {
    renderApp(<Probe />);
    await userEvent.click(screen.getByText('fav'));
    expect(screen.getByTestId('fav')).toHaveTextContent('true');
    await userEvent.click(screen.getByText('fav'));
    expect(screen.getByTestId('fav')).toHaveTextContent('false');
  });
  it('persists progress in localStorage and restores it on the next visit', async () => {
    const first = renderApp(<Probe />);
    await userEvent.click(screen.getByText('test'));
    expect(saved().xp).toBe(30);
    first.unmount();
    renderApp(<Probe />);
    expect(screen.getByTestId('xp')).toHaveTextContent('30');
  });
  it('falls back to a fresh start when saved data is damaged', () => {
    localStorage.setItem('sb_progress', '{this is not json');
    renderApp(<Probe />);
    expect(screen.getByTestId('xp')).toHaveTextContent('0');
  });
});
