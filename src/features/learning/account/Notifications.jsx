import {useEffect, useRef, useState} from 'react';
import {Empty} from '@/shared/components/PageStates.jsx';
import {useApp} from '@/context/AppContext.jsx';

function Notifications() {
  const {notifs} = useApp();
  const [n, setN] = useState(8);
  const ref = useRef();
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setN((x) => x + 8));
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, [notifs.length]);
  return (
    <>
      <h1>Notifications</h1>
      {notifs.length ? (
        notifs.slice(0, n).map((x, i) => (
          <p key={i} className="card row between">
            {x.m}
            <small>{new Date(x.t).toLocaleTimeString()}</small>
          </p>
        ))
      ) : (
        <Empty t="No notifications" d="Achievements and updates appear here." />
      )}
      <div
        ref={ref}
        style={{
          height: 10,
        }}
      />
    </>
  );
}

export default Notifications;
