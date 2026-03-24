import { View, ViewStyle } from 'react-native';
import { shadows, type ShadowVariant } from '@/src/constants/shadows';

export type { ShadowVariant };

type TiaShadowProps = {
  variant?: ShadowVariant;
  color?: string;
  children: React.ReactNode;
  style?: ViewStyle;
};

export const TiaShadow = ({
  variant = 'standard',
  color,
  children,
  style,
}: TiaShadowProps) => {
  const shadow = shadows[variant];
  const shadowColor = color ?? shadow.color;

  return (
    <View style={[{ position: 'relative' }, style]}>
      <View
        style={{
          position: 'absolute',
          top: shadow.y,
          left: shadow.x,
          right: -shadow.x,
          bottom: -shadow.y,
          backgroundColor: shadowColor,
        }}
      />
      <View style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </View>
    </View>
  );
};
