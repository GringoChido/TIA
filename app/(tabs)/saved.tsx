import { useState } from 'react';
import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useApp } from '@/src/context/app-context';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import { TiaCard } from '@/src/components/ui/tia-card';
import { OtomiBird } from '@/src/components/decorative/otomi-bird';
import { useSupabasePlaces } from '@/src/hooks/use-supabase-places';
import { useSupabaseEvents } from '@/src/hooks/use-supabase-events';
import type { TiaEvent } from '@/src/types/event';

type SavedTab = 'places' | 'events';

export default function SavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { savedPlaceIds, savedEventIds } = useApp();
  const [activeTab, setActiveTab] = useState<SavedTab>('places');

  const { places: allPlaces } = useSupabasePlaces();
  const { events: allEvents } = useSupabaseEvents();
  const savedPlaces = allPlaces.filter((p) => savedPlaceIds.includes(p.id));
  const savedEvents = allEvents.filter((e) => savedEventIds.includes(e.id));

  const getEventName = (event: TiaEvent) => {
    if (i18n.language === 'es') return event.nameEs;
    if (i18n.language === 'ja') return event.nameJa;
    return event.nameEn;
  };

  const colorBlocks = [colors.cobalt, colors.tomato, colors.sage, colors.marigold, colors.dusk];

  const emptyState = (
    <View style={styles.emptyState}>
      <OtomiBird size={120} color={colors.sage} />
      <TiaText variant="displayItalic" size="xl" color={colors.ink} style={styles.emptyTitle}>
        Nothing saved yet.
      </TiaText>
      <Pressable onPress={() => router.push('/(tabs)/ask')}>
        <TiaText variant="label" size="sm" color={colors.tomato} style={styles.emptyLink}>
          Ask Tia where to start →
        </TiaText>
      </Pressable>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TiaText variant="displayHeavy" size="4xl" style={styles.title}>
        {t('tabs.saved')}
      </TiaText>

      <View style={styles.tabs}>
        <TiaChip
          label={t('saved.places')}
          active={activeTab === 'places'}
          onPress={() => setActiveTab('places')}
        />
        <TiaChip
          label={t('saved.events')}
          active={activeTab === 'events'}
          onPress={() => setActiveTab('events')}
        />
      </View>

      {activeTab === 'places' ? (
        savedPlaces.length > 0 ? (
          <FlatList
            data={savedPlaces}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            renderItem={({ item, index }) => (
              <TiaCard
                id={item.id}
                name={item.name}
                category={item.category}
                neighborhood={item.neighborhood}
                emoji={item.emoji}
                imageUrl={item.imageUrl}
                colorBlock={colorBlocks[index % colorBlocks.length]}
                tiaApproved={item.tiaApproved}
                href={`/listing/${item.id}`}
                style={styles.gridCard}
              />
            )}
          />
        ) : emptyState
      ) : savedEvents.length > 0 ? (
        <FlatList
          data={savedEvents}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.eventCard}>
              <TiaText variant="wordmark" size="4xl" color={colors.tomato}>
                {new Date(item.date + 'T12:00:00').getDate()}
              </TiaText>
              <View style={styles.eventInfo}>
                <TiaText variant="display" size="md">{getEventName(item)}</TiaText>
                <TiaText variant="body" size="sm" color={colors.dust}>
                  {item.time} · {item.locationName}
                </TiaText>
              </View>
            </View>
          )}
        />
      ) : emptyState}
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
  tabs: {
    flexDirection: 'row',
    gap: spacing[8],
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[16],
  },
  list: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[32],
  },
  row: {
    gap: spacing[12],
  },
  gridCard: {
    flex: 1,
    width: 'auto' as unknown as number,
    marginBottom: spacing[12],
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[40],
    gap: spacing[16],
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyLink: {
    textDecorationLine: 'underline',
  },
  eventCard: {
    flexDirection: 'row',
    gap: spacing[12],
    paddingVertical: spacing[12],
    borderBottomWidth: 2,
    borderBottomColor: colors.ink + '15',
    alignItems: 'center',
  },
  eventInfo: {
    flex: 1,
    gap: spacing[2],
  },
});
