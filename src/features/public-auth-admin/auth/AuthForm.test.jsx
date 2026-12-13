import {describe, expect, it} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Route, Routes} from 'react-router-dom';
import Login from './Login.jsx';
import Register from './Register.jsx';
import Guard from '@/app/Guard.jsx';
import {admin, learner, renderApp} from '@/test/renderApp.jsx';

const Pages = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route
      path="/app"
      element={
        <Guard>
          <p>Learner dashboard page</p>
        </Guard>
      }
    />
    <Route
      path="/admin"
      element={
        <Guard role="admin">
          <p>Admin panel page</p>
        </Guard>
      }
    />
  </Routes>
);
const savedUser = () => JSON.parse(localStorage.getItem('sb_user'));

describe('Login workflow', () => {
  it('shows validation errors and does not log in with invalid data', async () => {
    renderApp(<Pages />, {route: '/login'});
    await userEvent.type(screen.getByLabelText(/email/i), 'not-an-email');
    await userEvent.type(screen.getByLabelText(/password/i), '123');
    await userEvent.click(screen.getByRole('button', {name: 'Log in'}));
    expect(screen.getByText('Enter a valid email.')).toBeInTheDocument();
    expect(screen.getByText('Password needs 6+ characters.')).toBeInTheDocument();
    expect(screen.getByRole('heading', {name: 'Welcome back'})).toBeInTheDocument();
    expect(localStorage.getItem('sb_user')).toBe('null');
  });
  it('logs a learner in, saves the user and opens the dashboard', async () => {
    renderApp(<Pages />, {route: '/login'});
    await userEvent.type(screen.getByLabelText(/email/i), 'asha@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'secret1');
    await userEvent.click(screen.getByRole('button', {name: 'Log in'}));
    expect(await screen.findByText('Learner dashboard page')).toBeInTheDocument();
    expect(savedUser()).toMatchObject({name: 'asha', email: 'asha@example.com', role: 'learner'});
  });
  it('gives the admin role to emails that start with "admin"', async () => {
    renderApp(<Pages />, {route: '/login'});
    await userEvent.type(screen.getByLabelText(/email/i), 'admin@school.org');
    await userEvent.type(screen.getByLabelText(/password/i), 'secret1');
    await userEvent.click(screen.getByRole('button', {name: 'Log in'}));
    expect(savedUser().role).toBe('admin');
  });
});

describe('Registration workflow', () => {
  it('requires a name of at least 2 letters', async () => {
    renderApp(<Pages />, {route: '/register'});
    await userEvent.type(screen.getByLabelText(/name/i), 'A');
    await userEvent.type(screen.getByLabelText(/email/i), 'a@b.co');
    await userEvent.type(screen.getByLabelText(/password/i), 'secret1');
    await userEvent.click(screen.getByRole('button', {name: 'Register'}));
    expect(screen.getByText('Enter your name (2+ letters).')).toBeInTheDocument();
  });
  it('creates the account with the typed name', async () => {
    renderApp(<Pages />, {route: '/register'});
    await userEvent.type(screen.getByLabelText(/name/i), '  Meera ');
    await userEvent.type(screen.getByLabelText(/email/i), 'meera@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'secret1');
    await userEvent.click(screen.getByRole('button', {name: 'Register'}));
    expect(await screen.findByText('Learner dashboard page')).toBeInTheDocument();
    expect(savedUser().name).toBe('Meera');
  });
});

describe('Protected routes (Guard)', () => {
  it('sends a visitor who is not logged in to the login page', () => {
    renderApp(<Pages />, {route: '/app'});
    expect(screen.getByRole('heading', {name: 'Welcome back'})).toBeInTheDocument();
  });
  it('lets a logged-in learner open /app', () => {
    renderApp(<Pages />, {route: '/app', user: learner});
    expect(screen.getByText('Learner dashboard page')).toBeInTheDocument();
  });
  it('keeps learners out of /admin (role-based access)', () => {
    renderApp(<Pages />, {route: '/admin', user: learner});
    expect(screen.getByText('Learner dashboard page')).toBeInTheDocument();
    expect(screen.queryByText('Admin panel page')).not.toBeInTheDocument();
  });
  it('lets an admin open /admin', () => {
    renderApp(<Pages />, {route: '/admin', user: admin});
    expect(screen.getByText('Admin panel page')).toBeInTheDocument();
  });
});
