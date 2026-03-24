import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';

type PressAnimationConfig = {
  shadowX?: number;
  shadowY?: number;
};

export const usePressAnimation = ({ shadowX = 4, shadowY = 4 }: PressAnimationConfig = {}) => {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const onPressIn = useCallback(() => {
    'worklet';
    scale.value = withTiming(0.97, { duration: 80, easing: Easing.out(Easing.ease) });
    translateX.value = withTiming(shadowX, { duration: 80 });
    translateY.value = withTiming(shadowY, { duration: 80 });
  }, [shadowX, shadowY, scale, translateX, translateY]);

  const onPressOut = useCallback(() => {
    'worklet';
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    translateX.value = withSpring(0, { damping: 15, stiffness: 300 });
    translateY.value = withSpring(0, { damping: 15, stiffness: 300 });
  }, [scale, translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return { animatedStyle, onPressIn, onPressOut };
};
