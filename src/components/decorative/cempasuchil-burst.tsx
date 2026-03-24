import Svg, { Path, Circle } from 'react-native-svg';
import { ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';

type CempasuchilBurstProps = {
  size?: number;
  color?: string;
  style?: ViewStyle;
};

export const CempasuchilBurst = ({
  size = 48,
  color = colors.marigold,
  style,
}: CempasuchilBurstProps) => {
  const cx = size / 2;
  const cy = size / 2;
  const petalLength = size * 0.38;
  const petalWidth = size * 0.18;

  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * 45 * Math.PI) / 180;
    const tipX = cx + Math.cos(angle) * petalLength;
    const tipY = cy + Math.sin(angle) * petalLength;
    const leftAngle = angle - Math.PI / 2;
    const rightAngle = angle + Math.PI / 2;
    const baseLeftX = cx + Math.cos(leftAngle) * petalWidth * 0.4;
    const baseLeftY = cy + Math.sin(leftAngle) * petalWidth * 0.4;
    const baseRightX = cx + Math.cos(rightAngle) * petalWidth * 0.4;
    const baseRightY = cy + Math.sin(rightAngle) * petalWidth * 0.4;
    const cpDist = petalLength * 0.6;
    const cpLeftX = cx + Math.cos(angle) * cpDist + Math.cos(leftAngle) * petalWidth;
    const cpLeftY = cy + Math.sin(angle) * cpDist + Math.sin(leftAngle) * petalWidth;
    const cpRightX = cx + Math.cos(angle) * cpDist + Math.cos(rightAngle) * petalWidth;
    const cpRightY = cy + Math.sin(angle) * cpDist + Math.sin(rightAngle) * petalWidth;

    return `M ${baseLeftX} ${baseLeftY} Q ${cpLeftX} ${cpLeftY} ${tipX} ${tipY} Q ${cpRightX} ${cpRightY} ${baseRightX} ${baseRightY} Z`;
  });

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={style}>
      {petals.map((d, i) => (
        <Path key={i} d={d} fill={color} />
      ))}
      <Circle cx={cx} cy={cy} r={size * 0.1} fill={colors.ink} />
    </Svg>
  );
};
