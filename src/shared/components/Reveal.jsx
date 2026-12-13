import {useEffect, useRef, useState} from 'react';

export function Reveal({children, className = ''}) {
  const r = useRef();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      {
        threshold: 0.15,
      },
    );
    io.observe(r.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={r} className={'reveal ' + (on ? 'in ' : '') + className}>
      {children}
    </div>
  );
}
