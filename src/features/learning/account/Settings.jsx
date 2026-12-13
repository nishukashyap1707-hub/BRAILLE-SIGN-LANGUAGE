import {useApp} from '@/context/AppContext.jsx';

function Settings() {
  const {settings: s, setSettings, toast} = useApp();
  const set = (k, v) => {
    setSettings({
      ...s,
      [k]: v,
    });
    toast('Settings changed');
  };
  return (
    <>
      <h1>Accessibility Settings</h1>
      <div className="glass form">
        <fieldset>
          <legend>Theme</legend>
          {['light', 'dark'].map((t) => (
            <label key={t}>
              <input
                type="radio"
                name="th"
                checked={s.theme === t}
                onChange={() => set('theme', t)}
              />{' '}
              {t}
            </label>
          ))}
        </fieldset>
        <label>
          Font size: {s.font}px
          <input
            type="range"
            min="14"
            max="22"
            value={s.font}
            onChange={(e) => set('font', +e.target.value)}
          />
        </label>
        {[
          ['contrast', 'High contrast'],
          ['motion', 'Reduced motion'],
          ['large', 'Large buttons'],
          ['sound', 'Sound / text-to-speech'],
          ['popups', 'Reminder & motivation pop-ups'],
        ].map(([k, l]) => (
          <label key={k}>
            <input
              type="checkbox"
              checked={k === 'popups' ? s[k] !== false : s[k]}
              onChange={(e) => set(k, e.target.checked)}
            />{' '}
            {l}
          </label>
        ))}
      </div>
    </>
  );
}

export default Settings;
