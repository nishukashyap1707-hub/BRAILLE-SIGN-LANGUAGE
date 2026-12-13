import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Quiz from './Quiz.jsx';

const questions = [
  {q: 'Which letter is ⠁?', opts: ['a', 'b'], a: 0, topic: 'Braille', hint: 'Dot 1 only'},
  {q: 'Sign for water?', opts: ['💧', '🔥'], a: 0, topic: 'Signs', hint: 'Think of drinking'},
];

describe('Quiz engine', () => {
  it('shows instant feedback in practice mode and reports results when finished', async () => {
    const onDone = vi.fn();
    render(<Quiz qs={questions} instant onDone={onDone} />);
    await userEvent.click(screen.getByRole('button', {name: 'a'}));
    expect(screen.getByRole('status')).toHaveTextContent('Correct');
    await userEvent.click(screen.getByRole('button', {name: /Next/}));
    await userEvent.click(screen.getByRole('button', {name: '🔥'})); // wrong answer
    expect(screen.getByRole('status')).toHaveTextContent('Incorrect');
    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));
    expect(onDone).toHaveBeenCalledTimes(1);
    const [results, , review] = onDone.mock.calls[0];
    expect(results).toEqual([
      ['Braille', true],
      ['Signs', false],
    ]);
    expect(review[1]).toMatchObject({you: '🔥', right: '💧'});
  });
  it('does not allow changing an answer after instant feedback', async () => {
    render(<Quiz qs={questions} instant onDone={() => {}} />);
    await userEvent.click(screen.getByRole('button', {name: 'b'}));
    await userEvent.click(screen.getByRole('button', {name: 'a'}));
    expect(screen.getByRole('status')).toHaveTextContent('Incorrect');
  });
  it('asks for confirmation before submitting a test, and counts unanswered questions', async () => {
    const onDone = vi.fn();
    render(<Quiz qs={questions} onDone={onDone} />);
    await userEvent.click(screen.getByRole('button', {name: 'a'}));
    await userEvent.click(screen.getByRole('button', {name: /Next/}));
    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));
    expect(screen.getByText(/You answered 1 of 2 questions/)).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', {name: 'Yes, submit'}));
    expect(onDone.mock.calls[0][0]).toEqual([
      ['Braille', true],
      ['Signs', false],
    ]);
  });
  it('shows the hint only when asked and disables Prev on the first question', async () => {
    render(<Quiz qs={questions} onDone={() => {}} />);
    expect(screen.queryByText(/Dot 1 only/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: 'Hint'}));
    expect(screen.getByText(/Dot 1 only/)).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /Prev/})).toBeDisabled();
  });
});
