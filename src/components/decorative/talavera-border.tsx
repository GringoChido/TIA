import Svg, { Rect } from 'react-native-svg';
import { ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';

type TalaveraBorderProps = {
  width?: number;
  height?: number;
  style?: ViewStyle;
};

const tileColors = [colors.cobalt, colors.cream, colors.tomato, colors.marigold];

export const TalaveraBorder = ({
  width = 360,
  height = 8,
  style,
}: TalaveraBorderProps) => {
  const tileSize = height;
  const tileCount = Math.ceil(width / tileSize);

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={style}>
      {Array.from({ length: tileCount }, (_, i) => (
        <Rect
          key={i}
          x={i * tileSize}
          y={0}
          width={tileSize}
          height={tileSize}
          fill={tileColors[i % tileColors.length]}
        />
      ))}
    </Svg>
  );
};
