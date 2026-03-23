import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';

type TiaChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  activeColor?: string;
  style?: ViewStyle;
};

export const TiaChip = ({
  label,
  active = false,
  onPress,
  activeColor = colors.cobalt,
  style,
}: TiaChipProps) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.chip,
      {
        backgroundColor: active ? activeColor : colors.cream,
        opacity: pressed ? 0.85 : 1,
      },
      style,
    ]}>
    <TiaText
      variant="label"
      size="sm"
      color={active ? colors.cream : colors.ink}
      uppercase>
      {label}
    </TiaText>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    borderWidth: borders.width,
    borderColor: borders.color,
    borderRadius: borders.radius.md,
    paddingVertical: spacing[8],
    paddingHorizontal: spacing[16],
  },
});
