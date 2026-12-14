import {toBraille} from '@/shared/utils/braille.js';

function Cell({d}) {
  const b = d.charCodeAt(0) - 0x2800;
  return (
    <span className="cell" aria-hidden="true">
      {[0, 3, 1, 4, 2, 5].map((i) => (
        <i key={i} className={(b >> i) & 1 ? 'on' : ''} />
      ))}
    </span>
  );
}

export function Braille({text, raw}) {
  const s = raw ? text : toBraille(text);
  return (
    <span className="bw" role="img" aria-label={'Braille for ' + (raw ? 'symbol' : text)}>
      {[...s].map((c, i) =>
        c === ' ' ? (
          <span key={i} className="gap" />
        ) : c === '\n' ? (
          <br key={i} />
        ) : (
          <Cell key={i} d={c} />
        ),
      )}
    </span>
  );
}
