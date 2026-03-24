import { Pressable, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { OtomiBird } from '@/src/components/decorative/otomi-bird';

export const AskBar = () => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => router.push('/(tabs)/ask')}
      style={({ pressed }) => [styles.container, { opacity: pressed ? 0.9 : 1 }]}>
      <OtomiBird size={20} color={colors.cream} />
      <TiaText variant="bodyItalic" size="sm" color={colors.cream + '66'} style={styles.placeholder}>
        {t('home.askPlaceholder')}
      </TiaText>
      <View style={styles.askButton}>
        <TiaText variant="labelHeavy" size="xs" color={colors.marigold} uppercase>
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
    paddingVertical: spacing[16],
    paddingHorizontal: spacing[16],
    borderWidth: borders.width,
    borderColor: colors.ink,
    gap: spacing[12],
  },
  placeholder: {
    flex: 1,
  },
  askButton: {
    marginLeft: spacing[8],
  },
});
