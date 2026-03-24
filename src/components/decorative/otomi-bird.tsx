import Svg, { Path, Circle } from 'react-native-svg';
import { ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';

type OtomiBirdProps = {
  size?: number;
  color?: string;
  style?: ViewStyle;
};

export const OtomiBird = ({
  size = 120,
  color = colors.sage,
  style,
}: OtomiBirdProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    style={style}>
    {/* Body */}
    <Path
      d="
        M 40 75
        C 40 55 50 40 65 38
        C 80 36 90 45 92 55
        C 94 65 90 78 78 82
        C 65 86 40 85 40 75
        Z
      "
      fill={color}
    />
    {/* Head */}
    <Circle cx={85} cy={42} r={14} fill={color} />
    {/* Eye */}
    <Circle cx={89} cy={40} r={3} fill={colors.cream} />
    <Circle cx={89.5} cy={39.5} r={1.5} fill={colors.ink} />
    {/* Beak */}
    <Path
      d="M 98 41 L 110 38 L 99 44 Z"
      fill={colors.marigold}
    />
    {/* Tail feathers */}
    <Path
      d="
        M 40 70
        C 30 60 15 55 8 50
        C 12 58 20 62 28 68
        M 40 75
        C 28 68 12 68 5 65
        C 12 70 22 72 32 76
        M 40 78
        C 30 78 18 82 10 82
        C 18 82 28 80 38 80
      "
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
      fill="none"
    />
    {/* Legs */}
    <Path
      d="
        M 60 84 L 58 100 L 52 105 M 58 100 L 64 105
        M 72 83 L 74 100 L 68 105 M 74 100 L 80 105
      "
      stroke={color}
      strokeWidth={2.5}
      strokeLinecap="round"
      fill="none"
    />
    {/* Wing detail */}
    <Path
      d="
        M 55 55 C 60 48 72 45 80 48
        M 52 62 C 58 56 70 54 78 56
        M 50 69 C 56 64 68 62 75 64
      "
      stroke={colors.cream}
      strokeWidth={1.5}
      strokeLinecap="round"
      fill="none"
      opacity={0.4}
    />
    {/* Crown/crest */}
    <Path
      d="
        M 80 30 C 82 22 78 18 76 25
        M 84 29 C 88 20 85 15 82 23
        M 88 31 C 93 24 91 18 87 26
      "
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      fill="none"
    />
  </Svg>
);
