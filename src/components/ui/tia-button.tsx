import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';
import { TiaShadow, type ShadowVariant } from './tia-shadow';

type TiaButtonProps = PressableProps & {
  title: string;
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  shadow?: ShadowVariant | false;
};

const bgColors = {
  primary: colors.cobalt,
  secondary: colors.cream,
  accent: colors.tomato,
} as const;

const textColors = {
  primary: colors.cream,
  secondary: colors.ink,
  accent: colors.cream,
} as const;

export const TiaButton = ({
  title,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  shadow = 'standard',
  style,
  ...props
}: TiaButtonProps) => {
  const paddingVertical = size === 'sm' ? spacing[8] : size === 'md' ? spacing[12] : spacing[16];
  const paddingHorizontal = size === 'sm' ? spacing[16] : size === 'md' ? spacing[24] : spacing[32];

  const button = (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bgColors[variant],
          paddingVertical,
          paddingHorizontal,
          opacity: pressed ? 0.9 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style as ViewStyle,
      ]}
      {...props}>
      <TiaText variant="labelHeavy" size={size === 'sm' ? 'sm' : 'md'} color={textColors[variant]} uppercase>
        {title}
      </TiaText>
    </Pressable>
  );

  if (shadow) {
    return (
      <TiaShadow variant={shadow} style={{ alignSelf: fullWidth ? 'stretch' : 'flex-start' }}>
        {button}
      </TiaShadow>
    );
  }

  return button;
};

const styles = StyleSheet.create({
  button: {
    borderWidth: borders.width,
    borderColor: borders.color,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
