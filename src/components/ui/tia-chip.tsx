import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';
import { TiaShadow } from './tia-shadow';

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
  activeColor = colors.tomato,
  style,
}: TiaChipProps) => (
  <TiaShadow variant="standard" style={style}>
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: active ? activeColor : colors.cream,
          opacity: pressed ? 0.9 : 1,
        },
      ]}>
      <TiaText
        variant="labelHeavy"
        size="xs"
        color={active ? colors.cream : colors.ink}
        uppercase>
        {label}
      </TiaText>
    </Pressable>
  </TiaShadow>
);

const styles = StyleSheet.create({
  chip: {
    borderWidth: borders.width,
    borderColor: borders.color,
    paddingVertical: spacing[8],
    paddingHorizontal: spacing[16],
  },
});
