import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { useSupabaseEvents } from '@/src/hooks/use-supabase-events';
import type { TiaEvent } from '@/src/types/event';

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
    <View style={styles.container}>
      <View style={styles.header}>
        <TiaText variant="display" size="xl" color={colors.cream}>
          {t('home.tonight')}
        </TiaText>
        <TiaText variant="body" size="sm" color={colors.marigold}>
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
            <Pressable style={styles.eventCard}>
              {/* PHOTO SLOT: event-card-[id]
                 Real photos by event type:
                 MUSIC → live band at Jardín, candlelit bar, jazz musicians
                 FOOD → mezcal glass close-up, taco, restaurant courtyard
                 ART → Fábrica La Aurora interior, gallery wall
                 MARKETS → Sunday market, artisan textiles, produce
                 CULTURE → Parroquia facade, candlelit procession
                 FESTIVALS → Desfile de los Locos, mojigangas, fireworks */}
              <TiaPhoto
                slot={`event-card-${item.id}`}
                src={`https://picsum.photos/400/120?random=${item.id}`}
                width="100%"
                height={120}
                alt={`${item.category} event photo`}
              />
              <View style={styles.eventCardText}>
                <TiaText variant="label" size="xs" color={colors.marigold} uppercase>
                  {item.category}
                </TiaText>
                <TiaText variant="label" size="md" color={colors.cream} numberOfLines={2}>
                  {getEventName(item)}
                </TiaText>
                <TiaText variant="body" size="xs" color={colors.cream} style={styles.time}>
                  {item.time} · {item.locationName}
                </TiaText>
                {item.isFree && (
                  <TiaText variant="label" size="xs" color={colors.marigold} uppercase>
                    {t('events.free')}
                  </TiaText>
                )}
              </View>
            </Pressable>
          )}
        />
      ) : (
        <Pressable onPress={() => router.push('/(tabs)/ask')} style={styles.emptyState}>
          <TiaText variant="body" size="md" color={colors.cream}>
            Nothing on tonight?
          </TiaText>
          <TiaText variant="label" size="sm" color={colors.marigold} uppercase>
            Ask Tia what to do →
          </TiaText>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.ink,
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
    gap: spacing[12],
  },
  eventCard: {
    borderWidth: borders.width,
    borderColor: colors.cream,
    borderRadius: borders.radius.md,
    width: 200,
    gap: spacing[4],
    overflow: 'hidden',
  },
  eventCardText: {
    padding: spacing[12],
    gap: spacing[4],
  },
  time: {
    opacity: 0.7,
  },
  emptyState: {
    paddingHorizontal: spacing[20],
    gap: spacing[4],
  },
});
