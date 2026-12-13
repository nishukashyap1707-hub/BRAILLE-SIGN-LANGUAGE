import {describe, expect, it, vi} from 'vitest';
import {screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App.jsx';
import {admin, jsonResponse, learner, renderApp} from './renderApp.jsx';

const stubApi = () =>
  vi.stubGlobal(
    'fetch',
    vi.fn(() => jsonResponse([{t: 'x', e: 'y', d: 'z'}])),
  );

describe('Navigation', () => {
  it('moves from the landing page to Login using the header buttons', async () => {
    stubApi();
    renderApp(<App />, {route: '/'});
    await userEvent.click(await screen.findByRole('link', {name: 'Log in'}));
    expect(await screen.findByRole('heading', {name: 'Welcome back'})).toBeInTheDocument();
  });
  it('marks the current page link in the public menu', async () => {
    stubApi();
    renderApp(<App />, {route: '/'});
    const nav = await screen.findByRole('navigation', {name: 'Public'});
    await userEvent.click(await screen.findByRole('link', {name: 'FAQ'}));
    await waitFor(() =>
      expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('FAQ'),
    );
  });
  it('shows the learner menu for a logged-in learner and hides the admin link', async () => {
    stubApi();
    renderApp(<App />, {route: '/app', user: learner});
    const nav = await screen.findByRole('navigation', {name: 'Learner'});
    expect(nav).toHaveTextContent('Translator');
    expect(nav).not.toHaveTextContent('Admin');
  });
  it('shows the Admin link only to admins', async () => {
    stubApi();
    renderApp(<App />, {route: '/app', user: admin});
    expect(await screen.findByRole('link', {name: 'Admin'})).toBeInTheDocument();
  });
  it('log out sends the user back to the login page', async () => {
    stubApi();
    renderApp(<App />, {route: '/app', user: learner});
    await userEvent.click(await screen.findByRole('button', {name: 'Log out'}));
    expect(await screen.findByRole('heading', {name: 'Welcome back'})).toBeInTheDocument();
  });
});

// Every route must open without crashing (a crash would throw inside render).
const PUBLIC = [
  '/',
  '/about',
  '/awareness',
  '/resources',
  '/faq',
  '/contact',
  '/login',
  '/register',
];
const LEARNER = [
  '/app',
  '/app/learn',
  '/app/learn/b1',
  '/app/track/braille',
  '/app/topic/b-alphabet',
  '/app/categories',
  '/app/translator',
  '/app/translator/text-to-braille',
  '/app/translator/braille-to-text',
  '/app/dictionary',
  '/app/communicate',
  '/app/translation-history',
  '/app/favorite-translations',
  '/app/emergency',
  '/app/scenarios',
  '/app/scenarios/s1',
  '/app/practice',
  '/app/practice/matching',
  '/app/practice/b2t',
  '/app/test/instructions',
  '/app/test',
  '/app/result',
  '/app/review',
  '/app/revision',
  '/app/progress',
  '/app/stats/achievements',
  '/app/planner',
  '/app/library',
  '/app/favorites',
  '/app/activity',
  '/app/notifications',
  '/app/explore',
  '/app/challenge',
  '/app/leaderboard',
  '/app/flashcards',
  '/app/feedback',
  '/app/checkin',
  '/app/certificate',
  '/app/stories',
  '/app/profile',
  '/app/settings',
];
const ADMIN = [
  '/admin',
  '/admin/users',
  '/admin/lessons',
  '/admin/signs',
  '/admin/categories',
  '/admin/questions',
  '/admin/resources',
  '/admin/settings',
];

describe('Unknown URLs', () => {
  it('show the Not Found page', async () => {
    stubApi();
    renderApp(<App />, {route: '/no-such-page'});
    expect(await screen.findByRole('heading', {name: /not found|404|lost/i})).toBeInTheDocument();
  });
});

describe('Every route opens without errors', () => {
  it.each([
    [PUBLIC, undefined],
    [LEARNER, learner],
    [ADMIN, admin],
  ])(
    'group %#',
    async (paths, user) => {
      stubApi();
      for (const route of paths) {
        localStorage.clear();
        const {unmount} = renderApp(<App />, {route, user});
        try {
          expect(await screen.findByRole('main')).toBeInTheDocument();
        } catch {
          throw new Error(
            'Route ' + route + ' did not render: ' + document.body.textContent.slice(0, 200),
          );
        }
        unmount();
      }
    },
    60000,
  );
});
