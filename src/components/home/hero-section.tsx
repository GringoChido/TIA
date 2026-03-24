import { View, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { AgaveSilhouette } from '@/src/components/decorative/agave-silhouette';
import { ModeToggle } from './mode-toggle';
import { AskBar } from './ask-bar';

const { width: SCREEN_W } = Dimensions.get('window');

export const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {/* Background agave decoration */}
      <View style={styles.agaveBg}>
        <AgaveSilhouette size={SCREEN_W * 0.7} color={colors.tomato} opacity={0.05} />
      </View>

      {/* Eyebrow */}
      <View style={styles.eyebrowRow}>
        <View style={styles.eyebrowLine} />
        <TiaText variant="labelHeavy" size="xs" color={colors.ink} style={styles.eyebrow}>
          YOUR LOCAL GUIDE · SMA
        </TiaText>
      </View>

      {/* Hero headline */}
      <View style={styles.headline}>
        <TiaText variant="displayHeavy" color={colors.ink} style={styles.headlineText}>
          FIND THE
        </TiaText>
        <View style={styles.soulRow}>
          <TiaText variant="displayItalic" color={colors.tomato} style={styles.headlineText}>
            SOUL.
          </TiaText>
          <View style={styles.soulUnderline} />
        </View>
      </View>

      {/* Sub-copy */}
      <TiaText variant="bodyItalic" size="md" color={colors.dust} style={styles.subCopy}>
        San Miguel de Allende — where every alley holds a mezcalería and every rooftop holds the Parroquia.
      </TiaText>

      {/* Visitor/Local toggle */}
      <ModeToggle />

      {/* Ask bar */}
      <AskBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[24],
    paddingBottom: spacing[24],
    backgroundColor: colors.cream,
    position: 'relative',
    overflow: 'hidden',
  },
  agaveBg: {
    position: 'absolute',
    left: -40,
    top: -20,
    opacity: 1,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    marginBottom: spacing[12],
  },
  eyebrowLine: {
    width: 40,
    height: 2,
    backgroundColor: colors.tomato,
  },
  eyebrow: {
    letterSpacing: 3,
  },
  headline: {
    marginBottom: spacing[16],
  },
  headlineText: {
    fontSize: 56,
    lineHeight: 56,
    letterSpacing: -2,
  },
  soulRow: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  soulUnderline: {
    position: 'absolute',
    bottom: 2,
    left: 0,
    right: -20,
    height: 4,
    backgroundColor: colors.tomato,
  },
  subCopy: {
    maxWidth: 360,
    lineHeight: 24,
    marginBottom: spacing[24],
  },
});
