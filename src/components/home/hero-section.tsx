import { View, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { ModeToggle } from './mode-toggle';
import { AskBar } from './ask-bar';

const { width: SCREEN_W } = Dimensions.get('window');
const HERO_HEIGHT = 400;

const HERO_IMAGE = 'https://images.unsplash.com/photo-1585501473842-f68f84929284?w=1200&q=85&auto=format';

export const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <TiaPhoto
        slot="hero-bg"
        src={HERO_IMAGE}
        width="100%"
        height={HERO_HEIGHT}
        overlay={colors.night}
        overlayOpacity={0.5}
        alt="San Miguel de Allende rooftop view"
        fill
      />

      <View style={styles.content}>
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowLine} />
          <TiaText variant="labelHeavy" size="xs" color={colors.cream} style={styles.eyebrow}>
            YOUR LOCAL GUIDE · SMA
          </TiaText>
        </View>

        <View style={styles.headline}>
          <TiaText variant="displayHeavy" color={colors.cream} style={styles.headlineText}>
            FIND THE
          </TiaText>
          <View style={styles.soulRow}>
            <TiaText variant="displayItalic" color={colors.marigold} style={styles.headlineText}>
              SOUL.
            </TiaText>
            <View style={styles.soulUnderline} />
          </View>
        </View>

        <TiaText variant="bodyItalic" size="md" color={colors.cream + 'CC'} style={styles.subCopy}>
          San Miguel de Allende — where every alley holds a mezcalería and every rooftop holds the Parroquia.
        </TiaText>

        <ModeToggle />
        <AskBar />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: HERO_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    ...StyleSheet.absoluteFillObject,
    paddingHorizontal: spacing[20],
    paddingTop: spacing[48],
    paddingBottom: spacing[24],
    justifyContent: 'flex-end',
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
    backgroundColor: colors.marigold,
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
    backgroundColor: colors.marigold,
  },
  subCopy: {
    maxWidth: 360,
    lineHeight: 24,
    marginBottom: spacing[24],
  },
});
