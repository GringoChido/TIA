import { View, StyleSheet } from 'react-native';
import Svg, { Defs, Pattern, Circle, Rect } from 'react-native-svg';

export const GrainOverlay = () => (
  <View style={styles.container} pointerEvents="none">
    <Svg width="100%" height="100%">
      <Defs>
        <Pattern id="grain" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <Circle cx="1" cy="2" r="0.5" fill="#1A1008" opacity="0.08" />
          <Circle cx="5" cy="6" r="0.4" fill="#1A1008" opacity="0.06" />
          <Circle cx="3" cy="7" r="0.3" fill="#1A1008" opacity="0.05" />
          <Circle cx="7" cy="1" r="0.4" fill="#1A1008" opacity="0.07" />
          <Circle cx="6" cy="4" r="0.3" fill="#1A1008" opacity="0.04" />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#grain)" />
    </Svg>
  </View>
);

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
});
