import {push} from '@/store';
import {useDispatch} from 'react-redux';
import {useEffect, useRef} from 'react';
import {today} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';
import {useLocalStorage} from '@/shared/hooks/useLocalStorage.js';

const QUOTES = [
  'Small steps every day build big skills. 🌱',
  'Every sign you learn opens a new conversation.',
  'Every Braille dot you learn is a bridge to someone. ⠃',
  'Progress, not perfection. Keep going! 💪',
  'Mistakes are proof that you are learning. ✨',
  'Your effort today makes communication easier for someone tomorrow. 💜',
  'Consistency beats intensity. Even 10 minutes counts! 🔥',
  'You are closer to your goal than yesterday. 🎯',
  'Learning to communicate is learning to include. 🌍',
  'Be proud of every lesson you finish today. 🏅',
  'Great things start with one practice session. 🚀',
  'Patience and practice make every sign easier.',
];

const HOUR = 3600000;

/* Scheduler: runs on the Home page and pushes pop-ups into the Redux store */
function Popups() {
  const {p, settings, user, lessons, signs} = useApp();
  const d = useDispatch();
  const [q, setQ] = useLocalStorage('sb_quote', {
    t: 0,
    i: -1,
  });
  const lastI = useRef(q.i);
  const [wb, setWb] = useLocalStorage('sb_wb', '');
  const [sod, setSod] = useLocalStorage('sb_sod', '');
  const done = p.tests.some((t) => t.date === today()),
    on = settings.popups !== false;
  // 1. daily test reminder (never after today's test is done)
  useEffect(() => {
    if (!on || done) return;
    const a = setTimeout(
      () =>
        d(
          push({
            kind: 'test',
            icon: '📝',
            title: 'Daily test time!',
            text: `10 questions · 15 minutes. Keep your 🔥 ${p.streak}-day streak going.`,
            to: '/app/test/instructions',
            cta: 'Take test',
          }),
        ),
      2000,
    );
    return () => clearTimeout(a);
  }, [on, done]);
  // 2. welcome back (once a day, only if the learner has started lessons)
  useEffect(() => {
    if (!on || !user || wb === today()) return;
    const next = lessons.find((l) => !p.done.includes(l.id));
    if (!p.done.length || !next) return;
    const last = lessons.find((l) => l.id === p.done[p.done.length - 1]);
    const a = setTimeout(() => {
      setWb(today());
      d(
        push({
          kind: 'welcome',
          icon: '',
          title: 'Welcome back!',
          text: `You left at "${last ? last.title : 'your last lesson'}". Continue with "${next.title}"?`,
          to: '/app/learn/' + next.id,
          cta: 'Continue',
        }),
      );
    }, 4500);
    return () => clearTimeout(a);
  }, [on, user]);
  // 3. sign of the day (once a day)
  useEffect(() => {
    if (!on || sod === today() || !signs.length) return;
    const s = signs[Math.floor(Date.now() / 864e5) % signs.length];
    const a = setTimeout(() => {
      setSod(today());
      d(
        push({
          kind: 'sign',
          icon: '',
          word: s.word,
          title: 'Sign of the day',
          text: `${s.word} — ${s.meaning}`,
          to: '/app/flashcards',
          cta: 'Practice it',
        }),
      );
    }, 9000);
    return () => clearTimeout(a);
  }, [on]);
  // 4. motivation every hour, a different thought each time (time saved in localStorage)
  useEffect(() => {
    if (!on) return;
    let a;
    const show = () => {
      let i;
      do {
        i = Math.floor(Math.random() * QUOTES.length);
      } while (i === lastI.current);
      lastI.current = i;
      setQ({
        t: Date.now(),
        i,
      });
      d(
        push({
          kind: 'quote',
          icon: '💜',
          title: 'Keep going!',
          text: QUOTES[i],
        }),
      );
      a = setTimeout(show, HOUR);
    };
    a = setTimeout(show, Math.max(15000, q.t + HOUR - Date.now()));
    return () => clearTimeout(a);
  }, [on]);
  return null;
}

export default Popups;
