import Svg, { Path } from 'react-native-svg';
import { ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';

type AgaveSilhouetteProps = {
  size?: number;
  color?: string;
  opacity?: number;
  style?: ViewStyle;
};

export const AgaveSilhouette = ({
  size = 200,
  color = colors.tomato,
  opacity = 0.06,
  style,
}: AgaveSilhouetteProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    style={style}>
    <Path
      d="
        M 100 180
        C 100 180 95 120 80 100
        C 65 80 40 65 30 40
        C 25 28 35 20 45 35
        C 55 50 70 75 85 95
        L 90 80
        C 80 55 60 30 55 15
        C 52 5 62 3 65 15
        C 70 30 80 60 90 80
        L 95 60
        C 90 40 82 20 80 8
        C 78 -2 88 -2 90 10
        C 93 25 95 45 97 60
        L 100 40
        C 100 25 98 10 100 3
        C 102 -3 104 3 103 10
        L 103 60
        C 105 45 108 25 110 10
        C 112 -2 122 -2 120 8
        C 118 20 110 40 105 60
        L 110 80
        C 120 60 130 30 135 15
        C 138 3 148 5 145 15
        C 140 30 120 55 110 80
        L 115 95
        C 130 75 145 50 155 35
        C 165 20 175 28 170 40
        C 160 65 135 80 120 100
        C 105 120 100 180 100 180
        Z
      "
      fill={color}
      opacity={opacity}
    />
  </Svg>
);
