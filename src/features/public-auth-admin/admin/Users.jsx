import {useState} from 'react';
import {Diff} from '@/shared/components/StatCard.jsx';
import {useApp} from '@/context/AppContext.jsx';

export function Users() {
  const {user, toast} = useApp();
  const [u, setU] = useState([
    {
      id: 1,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    {
      id: 2,
      name: 'Priya',
      email: 'priya@demo.com',
      role: 'learner',
    },
    {
      id: 3,
      name: 'Arjun',
      email: 'arjun@demo.com',
      role: 'learner',
    },
  ]);
  return (
    <>
      <h1>Users (demo)</h1>
      {u.map((x) => (
        <p key={x.id} className="card row between">
          {x.name} · {x.email} · <Diff d={x.role === 'admin' ? 'Hard' : 'Easy'} />
          {x.id !== 1 && (
            <button
              className="btn ghost"
              onClick={() => {
                setU(u.filter((y) => y.id !== x.id));
                toast('User deleted');
              }}
            >
              Delete
            </button>
          )}
        </p>
      ))}
    </>
  );
}
