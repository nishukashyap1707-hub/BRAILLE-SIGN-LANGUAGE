import {render} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {Provider as ReduxProvider} from 'react-redux';
import {Provider} from '@/context/AppContext.jsx';
import {makeStore} from '@/store';

const ROUTER_FLAGS = {v7_startTransition: true, v7_relativeSplatPath: true};

export const learner = {
  name: 'Asha',
  email: 'asha@example.com',
  role: 'learner',
  bio: '',
  interest: 'Braille',
};
export const admin = {...learner, name: 'Admin', email: 'admin@example.com', role: 'admin'};

// Renders any UI with Router + Redux + Context, like the real app (main.jsx).
// Pass `user` to start logged in. Data is saved in localStorage exactly like the real app.
export function renderApp(ui, {route = '/', user, store = makeStore()} = {}) {
  if (user) localStorage.setItem('sb_user', JSON.stringify(user));
  return render(
    <MemoryRouter initialEntries={[route]} future={ROUTER_FLAGS}>
      <ReduxProvider store={store}>
        <Provider>{ui}</Provider>
      </ReduxProvider>
    </MemoryRouter>,
  );
}

// Fake fetch response helper for API tests
export const jsonResponse = (body, status = 200) =>
  Promise.resolve({ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body)});
