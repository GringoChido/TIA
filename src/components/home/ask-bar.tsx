import { Pressable, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';

export const AskBar = () => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => router.push('/(tabs)/ask')}
      style={({ pressed }) => [styles.container, { opacity: pressed ? 0.9 : 1 }]}>
      <TiaText variant="body" size="md" color={colors.cream} style={styles.placeholder}>
        {t('home.askPlaceholder')}
      </TiaText>
      <View style={styles.askButton}>
        <TiaText variant="display" size="lg" color={colors.marigold}>
          {t('home.askButton')} →
        </TiaText>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[16],
    paddingHorizontal: spacing[20],
    borderWidth: borders.width,
    borderColor: colors.ink,
  },
  placeholder: {
    fontStyle: 'italic',
    opacity: 0.6,
    flex: 1,
  },
  askButton: {
    marginLeft: spacing[12],
  },
});
