import { cssInterop } from 'nativewind';
import Svg, { Path, Rect } from 'react-native-svg';

type GambitLogoProps = {
  size?: number;
  color?: string;
  className?: string;
};

// The G-mark: an open ring (radius 336, stroke 110, an 80° gap at 3 o'clock) with a
// crossbar on the right, on the same 1024 × 1024 canvas as the logo image files.
export function GambitLogo({ size = 36, color = '#16233A' }: GambitLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024" accessibilityLabel="GambitCS">
      <Path
        d="M 769.39 296.02 A 336 336 0 1 0 769.39 727.98"
        fill="none"
        stroke={color}
        strokeWidth={110}
        strokeLinecap="round"
      />
      <Rect x={552} y={457} width={241} height={110} rx={16} fill={color} />
    </Svg>
  );
}

// Lets the logo take its color from a class, like the icons: className="text-navy".
cssInterop(GambitLogo, {
  className: { target: false, nativeStyleToProp: { color: true } },
});
