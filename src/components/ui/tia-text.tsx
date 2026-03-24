import { Text, TextProps } from 'react-native';
import { fontFamilies, fontSizes } from '@/src/constants/typography';
import { colors } from '@/src/constants/colors';
import type { FontVariant } from '@/src/constants/typography';

type TiaTextProps = TextProps & {
  variant?: FontVariant;
  size?: keyof typeof fontSizes;
  color?: string;
  uppercase?: boolean;
};

const defaultSizes: Record<FontVariant, keyof typeof fontSizes> = {
  display: '3xl',
  displayHeavy: '5xl',
  displayItalic: '5xl',
  label: 'md',
  labelHeavy: 'md',
  body: 'md',
  bodyItalic: 'md',
  wordmark: '3xl',
};

const autoUppercase: Partial<Record<FontVariant, boolean>> = {
  wordmark: true,
  labelHeavy: true,
};

export const TiaText = ({
  variant = 'body',
  size,
  color = colors.ink,
  uppercase = false,
  style,
  children,
  ...props
}: TiaTextProps) => (
  <Text
    style={[
      {
        fontFamily: fontFamilies[variant],
        fontSize: fontSizes[size ?? defaultSizes[variant]],
        color,
        textTransform: uppercase || autoUppercase[variant] ? 'uppercase' : 'none',
      },
      style,
    ]}
    {...props}>
    {children}
  </Text>
);
