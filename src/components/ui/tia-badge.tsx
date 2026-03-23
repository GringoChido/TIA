import { View, StyleSheet } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';

type TiaBadgeProps = {
  label: string;
  color?: string;
  textColor?: string;
};

export const TiaBadge = ({
  label,
  color = colors.marigold,
  textColor = colors.ink,
}: TiaBadgeProps) => (
  <View style={[styles.badge, { backgroundColor: color }]}>
    <TiaText variant="label" size="xs" color={textColor} uppercase>
      {label}
    </TiaText>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[8],
    borderRadius: borders.radius.sm,
    borderWidth: borders.width,
    borderColor: borders.color,
    alignSelf: 'flex-start',
  },
});
