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
import { TiaShadow } from '@/src/components/ui/tia-shadow';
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
        selectedColor: colors.tomato,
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
      <TiaText variant="displayHeavy" size="4xl" style={styles.title}>
        {t('tabs.events')}
      </TiaText>

      {featuredEvent && (
        <View style={styles.featuredBanner}>
          <TiaPhoto
            slot="events-featured-banner"
            src="https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&q=85&auto=format"
            width="100%"
            height={220}
            overlay={colors.tomato}
            overlayOpacity={0.55}
            risograph
            alt="Featured event dramatic photo"
            fill
          />
          <View style={styles.featuredContent}>
            <TiaBadge label={featuredEvent.category} color={colors.cobalt} textColor={colors.cream} />
            <TiaText variant="displayItalic" size="3xl" color={colors.cream}>
              {getEventName(featuredEvent)}
            </TiaText>
            <TiaText variant="body" size="md" color={colors.cream + 'B3'}>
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
          selectedDayBackgroundColor: colors.tomato,
          selectedDayTextColor: colors.cream,
          dotColor: colors.marigold,
          arrowColor: colors.tomato,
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
          <TiaText variant="bodyItalic" color={colors.dust} style={styles.empty}>
            {t('events.noEvents')}
          </TiaText>
        }
        renderItem={({ item }) => (
          <TiaShadow variant="standard" style={styles.eventRowWrapper}>
            <View style={styles.eventRow}>
              <View style={styles.dateBlock}>
                <TiaText variant="wordmark" size="5xl" color={colors.tomato} style={styles.dateNumber}>
                  {new Date(item.date + 'T12:00:00').getDate()}
                </TiaText>
                <TiaText variant="labelHeavy" size="xs" color={colors.ink} uppercase>
                  {new Date(item.date + 'T12:00:00').toLocaleDateString('en', { month: 'short' })}
                </TiaText>
              </View>
              <View style={styles.eventInfo}>
                <TiaBadge label={item.category} />
                <TiaText variant="display" size="lg" numberOfLines={2}>
                  {getEventName(item)}
                </TiaText>
                <TiaText variant="body" size="sm" color={colors.dust}>
                  {item.time} · {item.locationName}
                </TiaText>
                {item.isFree && (
                  <TiaBadge label={t('events.free')} color={colors.marigold} />
                )}
              </View>
              <TiaPhoto
                slot={`event-thumb-${item.id}`}
                src={`https://images.unsplash.com/photo-1518638150340-f706e86654de?w=128&q=80&auto=format&random=${item.id}`}
                width={64}
                height={64}
                alt={`${item.category} event thumbnail`}
                borderWidth={2}
                risograph
                overlay={colors.cobalt}
              />
            </View>
          </TiaShadow>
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
    height: 220,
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
    gap: spacing[16],
  },
  eventRowWrapper: {
    marginBottom: spacing[4],
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[16],
    padding: spacing[12],
    borderWidth: borders.width,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
  },
  dateBlock: {
    width: 56,
    alignItems: 'center',
  },
  dateNumber: {
    lineHeight: 40,
  },
  eventInfo: {
    flex: 1,
    gap: spacing[4],
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing[32],
  },
});
