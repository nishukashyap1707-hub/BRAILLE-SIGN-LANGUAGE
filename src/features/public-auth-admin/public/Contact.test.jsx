import {describe, expect, it} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact.jsx';
import {renderApp} from '@/test/renderApp.jsx';

describe('Contact form (controlled form + validation)', () => {
  it('shows an error under every invalid field', async () => {
    renderApp(<Contact />);
    await userEvent.click(screen.getByRole('button', {name: /send/i}));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email.')).toBeInTheDocument();
    expect(screen.getByText('Message needs 10+ characters.')).toBeInTheDocument();
  });
  it('keeps what the user typed (controlled inputs)', async () => {
    renderApp(<Contact />);
    const name = screen.getByLabelText(/name/i);
    await userEvent.type(name, 'Asha');
    expect(name).toHaveValue('Asha');
  });
  it('shows the thank-you message after a valid submit', async () => {
    renderApp(<Contact />);
    await userEvent.type(screen.getByLabelText(/name/i), 'Asha');
    await userEvent.type(screen.getByLabelText(/email/i), 'asha@example.com');
    await userEvent.type(screen.getByLabelText(/message/i), 'I would like a school demo.');
    await userEvent.click(screen.getByRole('button', {name: /send/i}));
    expect(await screen.findByText(/Thanks Asha/)).toBeInTheDocument();
  });
});
