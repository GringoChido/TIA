import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { TiaText } from './tia-text';

type SoulScoreStampProps = {
  score?: number;
  size?: number;
  delay?: number;
  rotation?: number;
};

export const SoulScoreStamp = ({
  score = 98,
  size = 72,
  delay = 200,
  rotation = 12,
}: SoulScoreStampProps) => {
  const scale = useSharedValue(0);
  const rotate = useSharedValue(45);

  useEffect(() => {
    scale.value = withDelay(delay, withSpring(1, { damping: 8, stiffness: 200 }));
    rotate.value = withDelay(delay, withSpring(rotation, { damping: 10, stiffness: 150 }));
  }, [delay, rotation, scale, rotate]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  return (
    <Animated.View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }, animatedStyle]}>
      <TiaText variant="label" size="xs" color={colors.ink}>TIA</TiaText>
      <TiaText variant="wordmark" color={colors.ink} style={[styles.score, { fontSize: size * 0.5, lineHeight: size * 0.5 }]}>
        {score}
      </TiaText>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.marigold,
    borderWidth: borders.width,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  score: {
    marginTop: -4,
  },
});
