import {useNavigate} from 'react-router-dom';
import {useState} from 'react';
import {useApp} from '@/context/AppContext.jsx';
import {validateAuth} from '@/shared/utils/validation.js';

function AuthForm({reg}) {
  const {setUser} = useApp();
  const nav = useNavigate();
  const [f, setF] = useState({
    name: '',
    email: '',
    pw: '',
  });
  const [er, setEr] = useState({});
  const go = (e) => {
    e.preventDefault();
    const x = validateAuth(f, reg);
    setEr(x);
    if (Object.keys(x).length) return;
    setUser({
      name: f.name.trim() || f.email.split('@')[0],
      email: f.email,
      role: f.email.startsWith('admin') ? 'admin' : 'learner',
      bio: '',
      interest: 'Braille',
    });
    nav('/app');
  };
  return (
    <section className="sec narrow">
      <form className="glass form" onSubmit={go} noValidate>
        <h1>{reg ? 'Create account' : 'Welcome back'}</h1>
        {reg && (
          <label>
            Name
            <input
              value={f.name}
              onChange={(e) =>
                setF({
                  ...f,
                  name: e.target.value,
                })
              }
            />
            <em>{er.name}</em>
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={f.email}
            onChange={(e) =>
              setF({
                ...f,
                email: e.target.value,
              })
            }
          />
          <em>{er.email}</em>
        </label>
        <label>
          Password
          <input
            type="password"
            value={f.pw}
            onChange={(e) =>
              setF({
                ...f,
                pw: e.target.value,
              })
            }
          />
          <em>{er.pw}</em>
        </label>
        <button className="btn big">{reg ? 'Register' : 'Log in'}</button>
        <small>
          Demo only: data stays in your browser. Emails starting with “admin” get the admin panel.
        </small>
      </form>
    </section>
  );
}

export default AuthForm;
