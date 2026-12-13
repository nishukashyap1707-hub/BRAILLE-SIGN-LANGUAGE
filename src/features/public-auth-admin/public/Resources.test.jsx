import {describe, expect, it, vi} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Resources from './Resources.jsx';
import {jsonResponse, renderApp} from '@/test/renderApp.jsx';

const items = [
  {t: 'What is Braille?', e: '⠃', d: 'A tactile writing system.'},
  {t: 'Accessibility etiquette', e: '🤝', d: 'Ask before helping.'},
];

describe('Resources page (REST/JSON data)', () => {
  it('shows loading, then renders every item from the response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => jsonResponse(items)),
    );
    renderApp(<Resources />);
    expect(screen.getByText('Loading…')).toBeInTheDocument();
    expect(await screen.findByText('What is Braille?')).toBeInTheDocument();
    expect(screen.getByText('Accessibility etiquette')).toBeInTheDocument();
  });
  it('shows an empty state when the list is empty', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => jsonResponse([])),
    );
    renderApp(<Resources />);
    expect(await screen.findByText('No resources available yet.')).toBeInTheDocument();
  });
  it('shows the HTTP error and recovers after Retry', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockReturnValueOnce(jsonResponse({}, 500)).mockReturnValueOnce(jsonResponse(items)),
    );
    renderApp(<Resources />);
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 500');
    await userEvent.click(screen.getByRole('button', {name: /retry/i}));
    expect(await screen.findByText('What is Braille?')).toBeInTheDocument();
  });
});
