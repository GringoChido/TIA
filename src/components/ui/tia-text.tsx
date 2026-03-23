import { Text, TextProps, StyleSheet } from 'react-native';
import { fontFamilies, fontSizes } from '@/src/constants/typography';
import { colors } from '@/src/constants/colors';
import type { FontVariant } from '@/src/constants/typography';

type TiaTextProps = TextProps & {
  variant?: FontVariant;
  size?: keyof typeof fontSizes;
  color?: string;
  uppercase?: boolean;
};

export const TiaText = ({
  variant = 'body',
  size,
  color = colors.ink,
  uppercase = false,
  style,
  children,
  ...props
}: TiaTextProps) => {
  const defaultSize = variant === 'display' ? '3xl' : variant === 'label' || variant === 'labelHeavy' ? 'md' : 'md';

  return (
    <Text
      style={[
        {
          fontFamily: fontFamilies[variant],
          fontSize: fontSizes[size ?? defaultSize],
          color,
          textTransform: uppercase || variant === 'display' ? 'uppercase' : 'none',
        },
        style,
      ]}
      {...props}>
      {children}
    </Text>
  );
};
