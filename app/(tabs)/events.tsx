import { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar, DateData } from 'react-native-calendars';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { fontFamilies } from '@/src/constants/typography';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { useSupabaseEvents } from '@/src/hooks/use-supabase-events';
import type { TiaEvent, EventCategory } from '@/src/types/event';

const filterCategories = ['all', 'free', 'music', 'food', 'art', 'markets', 'festivals'] as const;
type FilterCategory = (typeof filterCategories)[number];

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();
  const { events: allEvents } = useSupabaseEvents();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const getEventName = (event: TiaEvent) => {
    if (i18n.language === 'es') return event.nameEs;
    if (i18n.language === 'ja') return event.nameJa;
    return event.nameEn;
  };

  const filteredEvents = useMemo(() => {
    let events = allEvents;
    if (selectedDate) {
      events = events.filter((e) => e.date === selectedDate);
    }
    if (activeFilter === 'free') {
      events = events.filter((e) => e.isFree);
    } else if (activeFilter !== 'all') {
      events = events.filter((e) => e.category === activeFilter);
    }
    return events;
  }, [selectedDate, activeFilter, allEvents]);

  const markedDates = useMemo(() => {
    const marks: Record<string, { marked: boolean; dotColor: string; selected?: boolean; selectedColor?: string }> = {};
    allEvents.forEach((e) => {
      marks[e.date] = { marked: true, dotColor: colors.marigold };
    });
    if (selectedDate) {
      marks[selectedDate] = {
        ...marks[selectedDate],
        selected: true,
        selectedColor: colors.cobalt,
        marked: marks[selectedDate]?.marked ?? false,
        dotColor: marks[selectedDate]?.dotColor ?? colors.marigold,
      };
    }
    return marks;
  }, [selectedDate, allEvents]);

  const today = new Date().toISOString().split('T')[0];
  const featuredEvent = allEvents.find((e) => e.date >= today) ?? allEvents[0];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TiaText variant="display" size="3xl" style={styles.title}>
        {t('tabs.events')}
      </TiaText>

      {/* PHOTO SLOT: events-featured-banner
         Real photo: the most visually dramatic SMA event photo
         available. Ideal: Semana Santa candlelit procession,
         Día de Muertos catrina parade, or Desfile de los Locos.
         This is the first thing people see on Events screen —
         it needs to make them want to go outside immediately. */}
      {featuredEvent && (
        <View style={styles.featuredBanner}>
          <TiaPhoto
            slot="events-featured-banner"
            src="https://picsum.photos/1400/200"
            width="100%"
            height={200}
            overlay={colors.tomato}
            overlayOpacity={0.65}
            alt="Featured event dramatic photo"
            fill
          />
          <View style={styles.featuredContent}>
            <TiaText variant="display" size="3xl" color={colors.cream}>
              {getEventName(featuredEvent)}
            </TiaText>
            <TiaText variant="body" size="md" color={colors.cream}>
              {featuredEvent.date} · {featuredEvent.time} · {featuredEvent.locationName}
            </TiaText>
            {featuredEvent.isFree && (
              <TiaBadge label={t('events.free')} color={colors.marigold} />
            )}
          </View>
        </View>
      )}

      <Calendar
        onDayPress={(day: DateData) => setSelectedDate(day.dateString === selectedDate ? '' : day.dateString)}
        markedDates={markedDates}
        theme={{
          backgroundColor: colors.cream,
          calendarBackground: colors.cream,
          todayTextColor: colors.tomato,
          selectedDayBackgroundColor: colors.cobalt,
          selectedDayTextColor: colors.cream,
          dotColor: colors.marigold,
          arrowColor: colors.ink,
          monthTextColor: colors.ink,
          textDayFontFamily: fontFamilies.body,
          textMonthFontFamily: fontFamilies.display,
          textDayHeaderFontFamily: fontFamilies.label,
          textMonthFontSize: 20,
        }}
        style={styles.calendar}
      />

      <View style={styles.filters}>
        {filterCategories.map((cat) => (
          <TiaChip
            key={cat}
            label={t(`categories.${cat}`)}
            active={activeFilter === cat}
            onPress={() => setActiveFilter(cat)}
          />
        ))}
      </View>

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <TiaText variant="body" color={colors.ink} style={styles.empty}>
            {t('events.noEvents')}
          </TiaText>
        }
        renderItem={({ item }) => (
          <View style={styles.eventRow}>
            <View style={styles.dateBlock}>
              <TiaText variant="display" size="4xl" color={colors.cobalt}>
                {new Date(item.date + 'T12:00:00').getDate()}
              </TiaText>
              <TiaText variant="label" size="xs" color={colors.cobalt} uppercase>
                {new Date(item.date + 'T12:00:00').toLocaleDateString('en', { month: 'short' })}
              </TiaText>
            </View>
            <View style={styles.eventInfo}>
              <TiaBadge label={item.category} />
              <TiaText variant="label" size="lg" numberOfLines={2}>
                {getEventName(item)}
              </TiaText>
              <TiaText variant="body" size="sm" color={colors.ink} style={styles.eventMeta}>
                {item.time} · {item.locationName}
              </TiaText>
              {item.isFree && (
                <TiaBadge label={t('events.free')} color={colors.marigold} />
              )}
            </View>
            {/* PHOTO SLOT: event-thumb-[id]
               Match photo type to event category */}
            <TiaPhoto
              slot={`event-thumb-${item.id}`}
              src={`https://picsum.photos/64/64?random=${item.id}`}
              width={64}
              height={64}
              alt={`${item.category} event thumbnail`}
              borderRadius={4}
              borderWidth={2}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  title: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[12],
    paddingBottom: spacing[8],
  },
  featuredBanner: {
    height: 200,
    position: 'relative',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  featuredContent: {
    padding: spacing[20],
    gap: spacing[4],
  },
  calendar: {
    borderBottomWidth: borders.width,
    borderBottomColor: borders.color,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    paddingHorizontal: spacing[20],
    paddingVertical: spacing[12],
  },
  list: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[32],
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[16],
    paddingVertical: spacing[12],
    borderBottomWidth: 1,
    borderBottomColor: colors.ink + '15',
  },
  dateBlock: {
    width: 56,
    alignItems: 'center',
  },
  eventInfo: {
    flex: 1,
    gap: spacing[4],
  },
  eventMeta: {
    opacity: 0.6,
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing[32],
    opacity: 0.5,
  },
});
