import {push} from '@/store';
import {useDispatch} from 'react-redux';
import {useEffect} from 'react';
import {levelOf} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

/* Milestones: streak celebration + level-up (work on any page) */
function Milestones() {
  const {p, settings} = useApp();
  const d = useDispatch();
  const [seen, setSeen] = useLocalStorage('sb_seen', {
    streak: 0,
    level: -1,
  });
  const lv = levelOf(p.xp),
    on = settings.popups !== false;
  useEffect(() => {
    if (!on || ![3, 7, 30].includes(p.streak) || seen.streak === p.streak) return;
    setSeen((s) => ({
      ...s,
      streak: p.streak,
    }));
    d(
      push({
        kind: 'celebrate',
        icon: '🔥',
        title: p.streak + '-day streak!',
        text: {
          3: 'Three days in a row — a habit is forming!',
          7: 'A full week! Your 7 Day Streak badge is unlocked.',
          30: 'A whole month of learning. Incredible dedication!',
        }[p.streak],
      }),
    );
  }, [p.streak]);
  useEffect(() => {
    if (seen.level < 0) {
      setSeen((s) => ({
        ...s,
        level: lv.i,
      }));
      return;
    }
    if (lv.i > seen.level) {
      setSeen((s) => ({
        ...s,
        level: lv.i,
      }));
      if (on)
        d(
          push({
            kind: 'levelup',
            icon: '🎖️',
            title: 'Level up!',
            text: `You are now a ${lv.name} with ${p.xp} XP. Keep climbing!`,
          }),
        );
    }
  }, [lv.i]);
  return null;
}

/* Host: renders whatever is in the Redux popup queue */

export default Milestones;
