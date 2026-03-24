import Svg, { Path } from 'react-native-svg';
import { ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';

type PapelPicadoBannerProps = {
  width?: number;
  height?: number;
  style?: ViewStyle;
};

const flagColors = [colors.tomato, colors.cobalt, colors.marigold, colors.ink];

export const PapelPicadoBanner = ({
  width = 360,
  height = 24,
  style,
}: PapelPicadoBannerProps) => {
  const flagWidth = 16;
  const flagCount = Math.ceil(width / flagWidth);
  const lineY = 2;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={style}>
      {/* String line */}
      <Path
        d={`M 0 ${lineY} L ${width} ${lineY}`}
        stroke={colors.ink}
        strokeWidth={1.5}
        fill="none"
      />
      {Array.from({ length: flagCount }, (_, i) => {
        const x = i * flagWidth;
        const flagColor = flagColors[i % flagColors.length];
        const flagH = height - lineY - 2;
        // Triangle flag with small diamond cutout
        return (
          <Path
            key={i}
            d={`
              M ${x} ${lineY}
              L ${x + flagWidth} ${lineY}
              L ${x + flagWidth / 2} ${lineY + flagH}
              Z
              M ${x + flagWidth / 2} ${lineY + flagH * 0.3}
              L ${x + flagWidth * 0.35} ${lineY + flagH * 0.5}
              L ${x + flagWidth / 2} ${lineY + flagH * 0.7}
              L ${x + flagWidth * 0.65} ${lineY + flagH * 0.5}
              Z
            `}
            fill={flagColor}
            fillRule="evenodd"
          />
        );
      })}
    </Svg>
  );
};
