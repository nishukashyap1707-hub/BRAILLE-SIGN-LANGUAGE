import {Braille} from '@/shared/components/BrailleDisplay.jsx';
import {SignArt} from '@/shared/components/SignGraphics.jsx';

export const Vis = ({l}) =>
  l.track === 'braille' ? (
    <Braille text={l.sample} />
  ) : (
    <span className="row">
      {l.sample.split(' ').map((w) => (
        <SignArt key={w} word={w} size={72} />
      ))}
    </span>
  );
