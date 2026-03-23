import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';

type TiaButtonProps = PressableProps & {
  title: string;
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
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
  style,
  ...props
}: TiaButtonProps) => {
  const paddingVertical = size === 'sm' ? spacing[8] : size === 'md' ? spacing[12] : spacing[16];
  const paddingHorizontal = size === 'sm' ? spacing[16] : size === 'md' ? spacing[24] : spacing[32];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bgColors[variant],
          paddingVertical,
          paddingHorizontal,
          opacity: pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style as ViewStyle,
      ]}
      {...props}>
      <TiaText variant="label" size={size === 'sm' ? 'sm' : 'md'} color={textColors[variant]} uppercase>
        {title}
      </TiaText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: borders.width,
    borderColor: borders.color,
    borderRadius: borders.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
