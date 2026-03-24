import { View, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookmarkIcon } from '@/src/components/ui/tab-icons';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import type { Language } from '@/src/types/user';

const languages: Language[] = ['en', 'es', 'ja'];

export const WordmarkHeader = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, i18n } = useTranslation();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        <View style={styles.leftRow}>
          <TiaText variant="wordmark" size="3xl" color={colors.ink} style={styles.wordmark}>
            TIA.
          </TiaText>
        </View>
        <View style={styles.rightRow}>
          {languages.map((lang, i) => (
            <Pressable
              key={lang}
              onPress={() => i18n.changeLanguage(lang)}>
              <TiaText
                variant="label"
                size="xs"
                color={i18n.language === lang ? colors.ink : colors.ink + '40'}
                uppercase>
                {t(`language.${lang}`)}
                {i < languages.length - 1 ? ' · ' : ''}
              </TiaText>
            </Pressable>
          ))}
          <Pressable onPress={() => router.push('/(tabs)/saved')} style={styles.savedBtn}>
            <BookmarkIcon size={18} color={colors.ink} strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cream,
    borderBottomWidth: 4,
    borderBottomColor: colors.ink,
  },
  inner: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[20],
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wordmark: {
    letterSpacing: -1,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
  },
  savedBtn: {
    padding: spacing[4],
    marginLeft: spacing[8],
  },
});
