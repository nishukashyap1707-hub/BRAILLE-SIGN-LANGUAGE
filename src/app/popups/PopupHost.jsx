import {dismiss} from '@/store';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {Hand, SignArt} from '@/shared/components/SignGraphics.jsx';
import Milestones from '@/app/popups/Milestones.jsx';
import {today} from '@/shared/utils/progress.js';
import {useApp} from '@/context/AppContext.jsx';

const COL = ['#ec9c9d', '#aa7f66', '#f6dcd8', '#7f5836', '#e8a33d'];

/* Host: renders whatever is in the Redux popup queue */
function PopupHost() {
  const list = useSelector((s) => s.popups.list),
    d = useDispatch(),
    nav = useNavigate(),
    loc = useLocation(),
    {p} = useApp();
  const hide = loc.pathname.startsWith('/app/test'),
    done = p.tests.some((t) => t.date === today());
  const left = hide
    ? []
    : list.filter(
        (i) => ['test', 'welcome', 'sign'].includes(i.kind) && !(i.kind === 'test' && done),
      );
  const quote = hide ? null : list.find((i) => i.kind === 'quote'),
    modal = list.find((i) => i.kind === 'celebrate' || i.kind === 'levelup');
  const x = (id) => d(dismiss(id));
  useEffect(() => {
    if (!quote) return;
    const t = setTimeout(() => x(quote.id), 15000);
    return () => clearTimeout(t);
  }, [quote && quote.id]);
  useEffect(() => {
    if (!modal) return;
    const k = (e) => e.key === 'Escape' && x(modal.id);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [modal && modal.id]);
  return (
    <>
      <Milestones />
      {left.length > 0 && (
        <div className="pc-stack">
          {left.map((it) => (
            <aside
              key={it.id}
              className={'pc pc-s pc-' + it.kind}
              role="dialog"
              aria-label={it.title}
            >
              <button className="pc-x" aria-label="Close" onClick={() => x(it.id)}>
                ✕
              </button>
              <span className="pc-ic">
                {it.kind === 'sign' ? (
                  <SignArt word={it.word} size={46} />
                ) : it.kind === 'welcome' ? (
                  <Hand s="1.6em" />
                ) : (
                  it.icon
                )}
              </span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <div className="pc-row">
                  <button
                    className="btn coral"
                    onClick={() => {
                      x(it.id);
                      nav(it.to);
                    }}
                  >
                    {it.cta}
                  </button>
                  <button className="btn ghost" onClick={() => x(it.id)}>
                    Later
                  </button>
                </div>
              </div>
            </aside>
          ))}
        </div>
      )}
      {quote && (
        <aside className="pc pc-quote" role="status" aria-live="polite">
          <button className="pc-x" aria-label="Close" onClick={() => x(quote.id)}>
            ✕
          </button>
          <span className="pc-ic">{quote.icon}</span>
          <div>
            <h3>{quote.title}</h3>
            <p>{quote.text}</p>
          </div>
          <i className="pc-bar" />
        </aside>
      )}
      {modal && (
        <div className="overlay" onClick={() => x(modal.id)}>
          <div
            className="pc-big"
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cf" aria-hidden="true">
              {Array.from(
                {
                  length: 28,
                },
                (_, k) => (
                  <i
                    key={k}
                    style={{
                      left: ((k * 3.7 + 2) % 100) + '%',
                      background: COL[k % 5],
                      animationDelay: (k % 7) * 0.35 + 's',
                      animationDuration: 2.6 + (k % 4) * 0.5 + 's',
                    }}
                  />
                ),
              )}
            </div>
            <span className="big-ic">{modal.icon}</span>
            <h2>{modal.title}</h2>
            <p>{modal.text}</p>
            <button className="btn coral big" autoFocus onClick={() => x(modal.id)}>
              Awesome!
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default PopupHost;
