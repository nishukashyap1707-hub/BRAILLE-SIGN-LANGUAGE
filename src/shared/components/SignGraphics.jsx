export const Hand = ({s = '1.15em'}) => (
  <svg
    className="hand"
    width={s}
    height={s}
    viewBox="0 0 100 100"
    aria-hidden="true"
    fill="currentColor"
    style={{
      verticalAlign: '-.2em',
    }}
  >
    <rect x="26" y="48" width="48" height="40" rx="16" />
    {[16, 8, 12, 22].map((y, i) => (
      <rect key={i} x={27 + i * 12} y={y} width="11" height="50" rx="5.5" />
    ))}
    <rect x="8" y="50" width="13" height="30" rx="6.5" transform="rotate(-38 20 76)" />
  </svg>
);

export function SignArt({word, size = 90}) {
  let h = 0;
  for (const c of String(word)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const up = [0, 1, 2, 3].map((i) => ((h >> i) & 1) === 1);
  if (!up.some(Boolean)) up[(h >> 4) % 4] = true;
  const th = ((h >> 8) & 1) === 1,
    rot = ((h >> 9) % 25) - 12,
    col = ['#f2c9a5', '#d9a37a', '#a8714a'][h % 3],
    len = [44, 52, 48, 40];
  return (
    <svg
      className="sign"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={'Sign illustration for ' + word}
      style={{
        '--sg': col,
      }}
    >
      <g transform={`rotate(${rot} 50 70)`}>
        {th && (
          <rect
            className="f"
            x="8"
            y="52"
            width="13"
            height="30"
            rx="6.5"
            transform="rotate(-38 20 76)"
          />
        )}
        <rect className="f" x="30" y="82" width="40" height="18" rx="5" />
        <rect className="f" x="26" y="46" width="48" height="40" rx="16" />
        {up.map((u, i) =>
          u ? (
            <rect
              key={i}
              className="f"
              x={27 + i * 12}
              y={46 - len[i]}
              width="11"
              height={len[i] + 10}
              rx="5.5"
            />
          ) : (
            <g key={i}>
              <rect className="f" x={27 + i * 12} y="38" width="11" height="22" rx="5.5" />
              <path className="k" d={`M${29 + i * 12} 45q3.5 4 7 0`} />
            </g>
          ),
        )}
        <rect
          x="29"
          y="52"
          width="42"
          height="30"
          rx="12"
          style={{
            fill: 'var(--sg)',
          }}
        />
        {!th && (
          <rect
            className="f"
            x="32"
            y="62"
            width="30"
            height="12"
            rx="6"
            transform="rotate(10 47 68)"
          />
        )}
      </g>
    </svg>
  );
}
