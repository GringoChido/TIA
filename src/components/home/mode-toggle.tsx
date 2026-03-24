import { View, Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useApp } from '@/src/context/app-context';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import type { UserMode } from '@/src/types/user';

export const ModeToggle = () => {
  const { t } = useTranslation();
  const { mode, setMode } = useApp();

  const options: { key: UserMode; label: string }[] = [
    { key: 'visitor', label: t('home.visitor') },
    { key: 'local', label: t('home.local') },
  ];

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <Pressable
          key={option.key}
          onPress={() => setMode(option.key)}
          style={[
            styles.option,
            mode === option.key && styles.optionActive,
          ]}>
          <TiaText
            variant="labelHeavy"
            size="sm"
            color={mode === option.key ? colors.cream : colors.ink + '50'}
            uppercase>
            {option.label}
          </TiaText>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 0,
    marginBottom: spacing[16],
  },
  option: {
    flex: 1,
    paddingVertical: spacing[12],
    alignItems: 'center',
    borderWidth: borders.width,
    borderColor: colors.ink,
    backgroundColor: 'transparent',
  },
  optionActive: {
    backgroundColor: colors.ink,
  },
});
