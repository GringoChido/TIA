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
import { TiaButton } from '@/src/components/ui/tia-button';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { useSupabasePlace } from '@/src/hooks/use-supabase-places';

const categoryColors: Record<string, string> = {
  eat: colors.tomato,
  drink: colors.marigold,
  do: colors.cobalt,
  stay: colors.cobalt,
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
        {/* PHOTO SLOT: detail-hero-[id]
           Real photos: the actual place.
           eat → restaurant courtyard, signature dish, candlelit table
           drink → bar interior, mezcal shelf, crowd scene
           do → the location itself in best light
           stay → hotel facade or most beautiful interior space
           Priority: always show people enjoying the space. Life in frame. */}
        <View style={[styles.hero, { paddingTop: insets.top }]}>
          <TiaPhoto
            slot={`detail-hero-${place.id}`}
            src={place.imageUrl ?? `https://picsum.photos/1400/280?random=${place.id}`}
            width="100%"
            height={280}
            overlay={heroColor}
            overlayOpacity={0.3}
            alt={`${place.name} hero photo`}
            fill
          />
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <TiaText variant="display" size="xl" color={colors.cream}>
              ← {t('listing.back')}
            </TiaText>
          </Pressable>
          <TiaText variant="display" size="4xl" color={colors.cream} style={styles.heroName}>
            {place.name}
          </TiaText>
        </View>

        {/* Info */}
        <View style={styles.infoSection}>
          <TiaText variant="display" size="4xl">{place.name}</TiaText>
          <View style={styles.metaRow}>
            <TiaBadge label={place.category} />
            <TiaText variant="label" size="sm" color={colors.ink} style={styles.neighborhood}>
              {place.neighborhood}
            </TiaText>
            <TiaText variant="label" size="sm" color={colors.ink}>
              {'$'.repeat(place.priceRange)}
            </TiaText>
          </View>

          {/* Tia Says */}
          {getTiaNote() && (
            <View style={styles.tiaSays}>
              <TiaText variant="display" size="lg" color={colors.marigold}>
                {t('listing.tiaSays')}
              </TiaText>
              <TiaText variant="body" size="md" style={styles.tiaSaysText}>
                {getTiaNote()}
              </TiaText>
            </View>
          )}

          {/* PHOTO SLOT: detail-gallery-[id]-[1/2/3]
             Real photos: show different aspects of the place.
             Photo 1: exterior or entrance
             Photo 2: food/drink/activity close-up
             Photo 3: atmosphere — people, light, vibe
             These 3 photos together should tell the complete
             story of why someone should go. */}
          <FlatList
            horizontal
            data={[1, 2, 3]}
            keyExtractor={(item) => String(item)}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photoStrip}
            renderItem={({ item: idx }) => (
              <TiaPhoto
                slot={`detail-gallery-${place.id}-${idx}`}
                src={`https://picsum.photos/180/140?random=${place.id}${idx}`}
                width={180}
                height={140}
                alt={`${place.name} gallery photo ${idx}`}
                borderRadius={4}
                borderWidth={2}
              />
            )}
          />

          {/* Details */}
          <View style={styles.details}>
            {place.hours && (
              <View style={styles.detailRow}>
                <TiaText variant="label" size="sm" uppercase>{t('listing.hours')}</TiaText>
                <TiaText variant="body" size="md">{place.hours}</TiaText>
              </View>
            )}
            {place.address && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(`maps:?q=${encodeURIComponent(place.address!)}`)}>
                <TiaText variant="label" size="sm" uppercase>{t('listing.address')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.address}</TiaText>
              </Pressable>
            )}
            {place.phone && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(`tel:${place.phone}`)}>
                <TiaText variant="label" size="sm" uppercase>{t('listing.phone')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.phone}</TiaText>
              </Pressable>
            )}
            {place.website && (
              <Pressable
                style={styles.detailRow}
                onPress={() => Linking.openURL(place.website!)}>
                <TiaText variant="label" size="sm" uppercase>{t('listing.website')}</TiaText>
                <TiaText variant="body" size="md" color={colors.cobalt}>{place.website}</TiaText>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.saveBar, { paddingBottom: insets.bottom + spacing[8] }]}>
        <Pressable
          onPress={() => toggleSavePlace(place.id)}
          style={[styles.saveButton, saved && styles.saveButtonActive]}>
          <TiaText variant="label" size="lg" color={saved ? colors.cream : colors.ink} uppercase>
            {saved ? `❤️ ${t('saved.saved')}` : `♡ ${t('saved.save')}`}
          </TiaText>
        </Pressable>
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
  heroName: {},
  backButton: {
    paddingTop: spacing[12],
    alignSelf: 'flex-start',
  },
  infoSection: {
    padding: spacing[20],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    marginTop: spacing[8],
  },
  neighborhood: {
    opacity: 0.7,
  },
  tiaSays: {
    marginTop: spacing[24],
    borderLeftWidth: 4,
    borderLeftColor: colors.marigold,
    paddingLeft: spacing[16],
    gap: spacing[8],
  },
  tiaSaysText: {
    lineHeight: 24,
  },
  photoStrip: {
    gap: 10,
    marginTop: spacing[24],
  },
  details: {
    marginTop: spacing[24],
    gap: spacing[16],
  },
  detailRow: {
    gap: spacing[4],
    paddingBottom: spacing[12],
    borderBottomWidth: 1,
    borderBottomColor: colors.ink + '15',
  },
  saveBar: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
    borderTopWidth: borders.width,
    borderTopColor: borders.color,
    backgroundColor: colors.cream,
  },
  saveButton: {
    borderWidth: borders.width,
    borderColor: borders.color,
    borderRadius: borders.radius.md,
    paddingVertical: spacing[16],
    alignItems: 'center',
    backgroundColor: colors.cream,
  },
  saveButtonActive: {
    backgroundColor: colors.tomato,
    borderColor: colors.tomato,
  },
});
