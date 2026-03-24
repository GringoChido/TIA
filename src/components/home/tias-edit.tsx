import { View, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { useSupabasePlaces } from '@/src/hooks/use-supabase-places';

const { width: SCREEN_W } = Dimensions.get('window');

const categoryColors: Record<string, string> = {
  eat: colors.tomato,
  drink: colors.cobalt,
  do: colors.sage,
  stay: colors.marigold,
};

export const TiasEdit = () => {
  const { i18n } = useTranslation();
  const { places } = useSupabasePlaces({ tiaApproved: true });
  const featured = places[0];

  if (!featured) return null;

  const tiaNote = i18n.language === 'es'
    ? featured.tiaNoteEs
    : i18n.language === 'ja'
      ? featured.tiaNoteJa
      : featured.tiaNoteEn;

  const accentColor = categoryColors[featured.category] ?? colors.cobalt;

  return (
    <View style={styles.container}>
      {/* Section header */}
      <View style={styles.headerRow}>
        <View>
          <TiaText variant="displayHeavy" size="6xl" color={colors.ink} style={styles.headerLine}>
            TIA'S
          </TiaText>
          <TiaText variant="displayItalic" size="6xl" color={colors.tomato} style={styles.headerLine}>
            EDIT.
          </TiaText>
        </View>
        <View style={styles.volBadge}>
          <TiaText variant="label" size="xs" color={colors.ink}>
            VOL. 01 / ISSUE 2026
          </TiaText>
        </View>
      </View>

      {/* Featured card */}
      <TiaShadow variant="hero">
        <View style={styles.card}>
          {/* Photo section */}
          <View style={styles.photoSection}>
            <TiaPhoto
              slot={`edit-featured-${featured.id}`}
              src={featured.imageUrl ?? 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=85&auto=format'}
              width="100%"
              height={280}
              overlay={accentColor}
              risograph
              alt={featured.name}
            />
            <View style={styles.featuredBadge}>
              <TiaBadge label="FEATURED" color={colors.tomato} textColor={colors.cream} />
            </View>
            {/* Soul Score stamp */}
            <View style={styles.soulScore}>
              <View style={styles.soulScoreInner}>
                <TiaText variant="label" size="xs" color={colors.ink}>TIA</TiaText>
                <TiaText variant="wordmark" size="5xl" color={colors.ink} style={styles.scoreNumber}>
                  98
                </TiaText>
              </View>
            </View>
          </View>

          {/* Content section */}
          <View style={styles.contentSection}>
            <TiaText variant="labelHeavy" size="xs" color={colors.tomato} uppercase style={styles.category}>
              {featured.category}
            </TiaText>
            <TiaText variant="displayHeavy" size="3xl" color={colors.ink}>
              {featured.name}
            </TiaText>
            <View style={styles.tags}>
              {featured.neighborhood && (
                <TiaBadge label={featured.neighborhood} color={colors.ink} textColor={colors.cream} />
              )}
              {featured.priceRange && (
                <TiaBadge label={'$'.repeat(featured.priceRange)} color={colors.cream} textColor={colors.ink} />
              )}
            </View>

            {tiaNote && (
              <View style={styles.noteSection}>
                <TiaText variant="labelHeavy" size="xs" color={colors.tomato} uppercase>
                  TIA SAYS:
                </TiaText>
                <TiaText variant="displayItalic" size="md" color={colors.ink} style={styles.noteText}>
                  {tiaNote}
                </TiaText>
              </View>
            )}

            <View style={styles.cta}>
              <TiaShadow variant="standard">
                <View style={styles.ctaButton}>
                  <TiaText variant="labelHeavy" size="sm" color={colors.cream} uppercase>
                    READ MORE →
                  </TiaText>
                </View>
              </TiaShadow>
            </View>
          </View>
        </View>
      </TiaShadow>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[32],
    paddingBottom: spacing[24],
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing[20],
  },
  headerLine: {
    lineHeight: 48,
  },
  volBadge: {
    borderBottomWidth: 4,
    borderBottomColor: colors.ink,
    paddingBottom: spacing[4],
  },
  card: {
    borderWidth: borders.width,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    overflow: 'hidden',
  },
  photoSection: {
    position: 'relative',
    height: 280,
  },
  featuredBadge: {
    position: 'absolute',
    top: spacing[12],
    left: spacing[12],
  },
  soulScore: {
    position: 'absolute',
    top: -8,
    right: -8,
    transform: [{ rotate: '12deg' }],
  },
  soulScoreInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.marigold,
    borderWidth: borders.width,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNumber: {
    lineHeight: 36,
    marginTop: -4,
  },
  contentSection: {
    padding: spacing[20],
  },
  category: {
    letterSpacing: 2,
    marginBottom: spacing[4],
  },
  tags: {
    flexDirection: 'row',
    gap: spacing[8],
    marginTop: spacing[12],
  },
  noteSection: {
    marginTop: spacing[20],
  },
  noteText: {
    lineHeight: 26,
    marginTop: spacing[8],
    fontStyle: 'italic',
  },
  cta: {
    marginTop: spacing[20],
    alignSelf: 'flex-start',
  },
  ctaButton: {
    backgroundColor: colors.tomato,
    paddingVertical: spacing[12],
    paddingHorizontal: spacing[24],
    borderWidth: borders.width,
    borderColor: colors.ink,
  },
});
