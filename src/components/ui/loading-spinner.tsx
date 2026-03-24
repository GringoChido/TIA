import { useEffect } from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { CempasuchilBurst } from '@/src/components/decorative/cempasuchil-burst';
import { colors } from '@/src/constants/colors';

type LoadingSpinnerProps = {
  size?: number;
  color?: string;
  style?: ViewStyle;
};

export const LoadingSpinner = ({
  size = 48,
  color = colors.marigold,
  style,
}: LoadingSpinnerProps) => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 2000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={[animatedStyle, style]}>
      <CempasuchilBurst size={size} color={color} />
    </Animated.View>
  );
};
