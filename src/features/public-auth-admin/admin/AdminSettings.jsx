import {useApp} from '@/context/AppContext.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

export function AdminSettings() {
  const {toast} = useApp();
  const [s, setS] = useLocalStorage('sb_admin', {
    name: 'SignBridge',
    reg: true,
  });
  return (
    <>
      <h1>Admin Settings</h1>
      <div className="glass form">
        <label>
          Site name
          <input
            value={s.name}
            onChange={(e) =>
              setS({
                ...s,
                name: e.target.value,
              })
            }
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={s.reg}
            onChange={(e) => {
              setS({
                ...s,
                reg: e.target.checked,
              });
              toast('Settings changed');
            }}
          />{' '}
          Allow new registrations
        </label>
      </div>
    </>
  );
}
