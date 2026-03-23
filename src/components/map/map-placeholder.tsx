import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';

export const MapPlaceholder = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TiaText variant="display" size="3xl" style={styles.title}>
        {t('map.title')}
      </TiaText>
      <View style={styles.placeholder}>
        <TiaText size="5xl" style={styles.emoji}>📍</TiaText>
        <TiaText variant="display" size="xl" color={colors.cobalt}>
          SAN MIGUEL DE ALLENDE
        </TiaText>
        <TiaText variant="body" size="md" color={colors.ink} style={styles.text}>
          Map is available on iOS and Android devices.
        </TiaText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  title: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[12],
    paddingBottom: spacing[8],
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[12],
    paddingHorizontal: spacing[40],
  },
  emoji: {
    textAlign: 'center',
  },
  text: {
    textAlign: 'center',
    opacity: 0.5,
  },
});
