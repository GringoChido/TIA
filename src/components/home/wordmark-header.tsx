import { View, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookmarkIcon } from '@/src/components/ui/tab-icons';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { borders } from '@/src/constants/borders';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import type { Language } from '@/src/types/user';

const languages: Language[] = ['en', 'es', 'ja'];

export const WordmarkHeader = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, i18n } = useTranslation();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[12] }]}>
      {/* PHOTO SLOT: hero-bg — SMA rooftops + Parroquia at golden hour */}
      <TiaPhoto
        slot="hero-bg"
        src="https://picsum.photos/1400/400"
        width="100%"
        height={400}
        overlay={colors.marigold}
        overlayOpacity={0.8}
        alt="San Miguel de Allende rooftops at golden hour"
        fill
      />
      <View style={styles.contentOverlay}>
        <View style={styles.topRow}>
          <TiaText variant="label" size="xs" color={colors.ink} uppercase style={styles.eyebrow}>
            {t('home.eyebrow')}
          </TiaText>
          <View style={styles.topActions}>
            <Pressable onPress={() => router.push('/(tabs)/saved')} style={styles.savedBtn}>
              <BookmarkIcon size={18} color={colors.ink} strokeWidth={2} />
            </Pressable>
            {languages.map((lang) => (
              <Pressable
                key={lang}
                onPress={() => i18n.changeLanguage(lang)}
                style={[
                  styles.langButton,
                  i18n.language === lang && styles.langButtonActive,
                ]}>
                <TiaText
                  variant="label"
                  size="xs"
                  color={i18n.language === lang ? colors.cream : colors.ink}
                  uppercase>
                  {t(`language.${lang}`)}
                </TiaText>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.wordmark}>
          <TiaText
            variant="display"
            color={colors.tomato}
            style={styles.wordmarkText}>
            TIA
          </TiaText>
          <TiaText
            variant="display"
            color={colors.tomato}
            style={styles.wordmarkText}>
            .
          </TiaText>
        </View>

        <TiaText variant="label" size="xs" color="rgba(26,16,8,0.45)" uppercase style={styles.city}>
          {t('home.city')}
        </TiaText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  contentOverlay: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[20],
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    letterSpacing: 2,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  },
  savedBtn: {
    padding: spacing[4],
  },
  langButton: {
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[8],
    borderRadius: borders.radius.sm,
  },
  langButtonActive: {
    backgroundColor: colors.ink,
  },
  wordmark: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing[4],
  },
  wordmarkText: {
    fontSize: 96,
    lineHeight: 96 * 0.82,
    letterSpacing: -2,
  },
  city: {
    letterSpacing: 1.5,
    marginTop: spacing[8],
  },
});
