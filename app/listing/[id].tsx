import { View, ScrollView, Pressable, FlatList, StyleSheet, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useApp } from '@/src/context/app-context';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';
import { useSupabasePlace } from '@/src/hooks/use-supabase-places';

const categoryColors: Record<string, string> = {
  eat: colors.tomato,
  drink: colors.cobalt,
  do: colors.sage,
  stay: colors.marigold,
};

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();
  const { isPlaceSaved, toggleSavePlace } = useApp();

  const { place, loading } = useSupabasePlace(id);
  if (loading || !place) {
    return (
      <View style={[styles.container, styles.center]}>
        <TiaText variant="body" size="lg">{loading ? t('common.loading') : t('common.error')}</TiaText>
      </View>
    );
  }

  const saved = isPlaceSaved(place.id);
  const heroColor = categoryColors[place.category] ?? colors.cobalt;

  const getTiaNote = () => {
    if (i18n.language === 'es') return place.tiaNoteEs;
    if (i18n.language === 'ja') return place.tiaNoteJa;
    return place.tiaNoteEn;
  };

  return (
    <View style={styles.container}>
      <ScrollView bounces={false}>
        {/* Hero */}
        <View style={[styles.hero, { paddingTop: insets.top }]}>
          <TiaPhoto
            slot={`detail-hero-${place.id}`}
            src={place.imageUrl ?? `https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1200&q=85&auto=format&random=${place.id}`}
            width="100%"
            height={280}
            overlay={heroColor}
            risograph
            alt={`${place.name} hero photo`}
            fill
          />
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <View style={styles.backButtonInner}>
              <TiaText variant="labelHeavy" size="sm" color={colors.ink}>
                ← {t('listing.back')}
              </TiaText>
            </View>
          </Pressable>
          <TiaText variant="displayItalic" size="4xl" color={colors.cream} style={styles.heroName}>
            {place.name}
          </TiaText>
          {/* Soul Score stamp */}
          <View style={styles.soulScore}>
            <View style={styles.soulScoreInner}>
              <TiaText variant="label" size="xs" color={colors.ink}>TIA</TiaText>
              <TiaText variant="wordmark" size="4xl" color={colors.ink} style={styles.scoreNum}>
                98
              </TiaText>
            </View>
          </View>
        </View>

        {/* Tia Says */}
        {getTiaNote() && (
          <View style={styles.tiaSays}>
            <TiaText variant="labelHeavy" size="xs" color={colors.tomato} uppercase>
              TIA SAYS:
            </TiaText>
            <TiaText variant="display" size="lg" color={colors.ink} style={styles.tiaSaysText}>
              {getTiaNote()}
            </TiaText>
          </View>
        )}

        {/* Info */}
        <View style={styles.infoSection}>
          <View style={styles.metaRow}>
            <TiaBadge label={place.category} />
            {place.neighborhood && (
              <TiaBadge label={place.neighborhood} color={colors.ink} textColor={colors.cream} />
            )}
            <TiaBadge label={'$'.repeat(place.priceRange)} color={colors.cream} textColor={colors.ink} />
          </View>

          {/* Photo Gallery */}
          <FlatList
            horizontal
            data={[1, 2, 3]}
            keyExtractor={(item) => String(item)}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photoStrip}
            renderItem={({ item: idx }) => (
              <TiaShadow variant="standard">
                <TiaPhoto
                  slot={`detail-gallery-${place.id}-${idx}`}
                  src={`https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=360&q=80&auto=format&random=${place.id}${idx}`}
                  width={160}
                  height={120}
                  alt={`${place.name} gallery photo ${idx}`}
                  borderWidth={2}
                  risograph
                  overlay={heroColor}
                />
              </TiaShadow>
            )}
          />

          {/* Details */}
          <View style={styles.details}>
            {place.hours && (
              <View style={styles.detailRow}>
                <TiaText variant="labelHeavy" size="xs" color={colors.ink} uppercase>{t('listing.hours')}</TiaText>
                <TiaText variant="body" size="md">{place.hours}</TiaText>
              </View>
            )}
            {place.address && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(`maps:?q=${encodeURIComponent(place.address!)}`)}>
                <TiaText variant="labelHeavy" size="xs" color={colors.ink} uppercase>{t('listing.address')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.address}</TiaText>
              </Pressable>
            )}
            {place.phone && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(`tel:${place.phone}`)}>
                <TiaText variant="labelHeavy" size="xs" color={colors.ink} uppercase>{t('listing.phone')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.phone}</TiaText>
              </Pressable>
            )}
            {place.website && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(place.website!)}>
                <TiaText variant="labelHeavy" size="xs" color={colors.ink} uppercase>{t('listing.website')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.website}</TiaText>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.saveBar, { paddingBottom: insets.bottom + spacing[8] }]}>
        <TiaShadow variant={saved ? 'hero' : 'standard'}>
          <Pressable
            onPress={() => toggleSavePlace(place.id)}
            style={[styles.saveButton, saved && styles.saveButtonActive]}>
            <TiaText variant="labelHeavy" size="lg" color={saved ? colors.cream : colors.ink} uppercase>
              {saved ? `❤️ ${t('saved.saved')}` : `♡ ${t('saved.save')}`}
            </TiaText>
          </Pressable>
        </TiaShadow>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    height: 280,
    justifyContent: 'space-between',
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[20],
    position: 'relative',
    overflow: 'hidden',
  },
  heroName: {
    textShadow: '2px 2px 0px #1A1008',
  },
  backButton: {
    paddingTop: spacing[12],
    alignSelf: 'flex-start',
  },
  backButtonInner: {
    backgroundColor: colors.cream,
    borderWidth: borders.width,
    borderColor: colors.ink,
    paddingVertical: spacing[8],
    paddingHorizontal: spacing[12],
  },
  soulScore: {
    position: 'absolute',
    top: spacing[48],
    right: spacing[16],
    transform: [{ rotate: '15deg' }],
  },
  soulScoreInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.marigold,
    borderWidth: borders.width,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNum: {
    lineHeight: 32,
    marginTop: -4,
  },
  tiaSays: {
    marginHorizontal: spacing[20],
    marginTop: spacing[20],
    paddingVertical: spacing[20],
    paddingHorizontal: spacing[16],
    backgroundColor: colors.marigold + '1A',
    borderTopWidth: borders.width,
    borderBottomWidth: borders.width,
    borderColor: colors.ink,
    gap: spacing[8],
  },
  tiaSaysText: {
    lineHeight: 28,
    fontStyle: 'italic',
  },
  infoSection: {
    padding: spacing[20],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    flexWrap: 'wrap',
  },
  photoStrip: {
    gap: spacing[12],
    marginTop: spacing[24],
    paddingBottom: spacing[8],
  },
  details: {
    marginTop: spacing[24],
    gap: spacing[16],
  },
  detailRow: {
    gap: spacing[4],
    paddingBottom: spacing[12],
    borderBottomWidth: 2,
    borderBottomColor: colors.ink + '15',
  },
  saveBar: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
    borderTopWidth: 4,
    borderTopColor: colors.ink,
    backgroundColor: colors.cream,
  },
  saveButton: {
    borderWidth: borders.width,
    borderColor: borders.color,
    paddingVertical: spacing[16],
    alignItems: 'center',
    backgroundColor: colors.cream,
  },
  saveButtonActive: {
    backgroundColor: colors.tomato,
    borderColor: colors.tomato,
  },
});
