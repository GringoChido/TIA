import { View, FlatList, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { PapelPicadoBanner } from '@/src/components/decorative/papel-picado-banner';
import { useSupabaseEvents } from '@/src/hooks/use-supabase-events';
import type { TiaEvent } from '@/src/types/event';

const { width: SCREEN_W } = Dimensions.get('window');
const today = new Date().toISOString().split('T')[0];

export const TonightStrip = () => {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { events } = useSupabaseEvents();
  const tonightEvents = events.filter((e) => e.date === today);

  const getEventName = (event: TiaEvent) => {
    const lang = i18n.language;
    if (lang === 'es') return event.nameEs;
    if (lang === 'ja') return event.nameJa;
    return event.nameEn;
  };

  const dateStr = new Date().toLocaleDateString(i18n.language === 'ja' ? 'ja-JP' : i18n.language === 'es' ? 'es-MX' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.wrapper}>
      <PapelPicadoBanner width={SCREEN_W} height={24} />
      <View style={styles.container}>
        <View style={styles.header}>
          <TiaText variant="wordmark" size="5xl" color={colors.marigold}>
            TONIGHT
          </TiaText>
          <TiaText variant="label" size="xs" color={colors.dust}>
            {dateStr}
          </TiaText>
        </View>
        {tonightEvents.length > 0 ? (
          <FlatList
            horizontal
            data={tonightEvents}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <TiaShadow variant="standard">
                <Pressable style={styles.eventCard}>
                  <TiaPhoto
                    slot={`event-card-${item.id}`}
                    src={`https://images.unsplash.com/photo-1518638150340-f706e86654de?w=400&q=80&auto=format&random=${item.id}`}
                    width="100%"
                    height={100}
                    overlay={colors.night}
                    overlayOpacity={0.4}
                    risograph
                    alt={`${item.category} event photo`}
                  />
                  <View style={styles.eventCardText}>
                    <TiaBadge label={item.category} color={colors.cobalt} textColor={colors.cream} />
                    <TiaText variant="display" size="md" color={colors.ink} numberOfLines={2}>
                      {getEventName(item)}
                    </TiaText>
                    <TiaText variant="body" size="xs" color={colors.dust}>
                      {item.time} · {item.locationName}
                    </TiaText>
                    {item.isFree && (
                      <TiaBadge label={t('events.free')} color={colors.marigold} textColor={colors.ink} />
                    )}
                  </View>
                </Pressable>
              </TiaShadow>
            )}
          />
        ) : (
          <Pressable onPress={() => router.push('/(tabs)/ask')} style={styles.emptyState}>
            <TiaText variant="body" size="md" color={colors.cream}>
              Nothing on tonight?
            </TiaText>
            <TiaText variant="labelHeavy" size="sm" color={colors.marigold} uppercase>
              Ask Tia what to do →
            </TiaText>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.ink,
  },
  container: {
    paddingVertical: spacing[16],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: spacing[20],
    marginBottom: spacing[12],
  },
  list: {
    paddingHorizontal: spacing[20],
    gap: spacing[16],
    paddingBottom: spacing[8],
  },
  eventCard: {
    borderWidth: borders.width,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    width: 200,
    overflow: 'hidden',
  },
  eventCardText: {
    padding: spacing[12],
    gap: spacing[4],
  },
  emptyState: {
    paddingHorizontal: spacing[20],
    gap: spacing[4],
  },
});
