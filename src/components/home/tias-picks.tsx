import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useApp } from '@/src/context/app-context';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaCard } from '@/src/components/ui/tia-card';
import { useSupabasePlaces } from '@/src/hooks/use-supabase-places';

const colorBlocks = [colors.cobalt, colors.marigold, colors.tomato];
const params = { tiaApproved: true };

// Visitor: highlight attractions, top restaurants, must-see spots
const visitorCategories = ['do', 'eat', 'stay', 'drink'];
// Local: prioritize bars, cheap eats, services, hidden spots
const localCategories = ['drink', 'eat', 'do'];

export const TiasPicks = () => {
  const { t } = useTranslation();
  const { mode } = useApp();
  const { places, loading } = useSupabasePlaces(params);

  const sortedPlaces = [...places].sort((a, b) => {
    const order = mode === 'visitor' ? visitorCategories : localCategories;
    const aIdx = order.indexOf(a.category);
    const bIdx = order.indexOf(b.category);
    return (aIdx === -1 ? 99 : aIdx) - (bIdx === -1 ? 99 : bIdx);
  });

  const sectionTitle = mode === 'visitor'
    ? t('home.tiasPicks')
    : (t('home.localFaves') ?? "LOCAL FAVORITES");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TiaText variant="display" size="4xl">
          {sectionTitle}
        </TiaText>
        <TiaText variant="label" size="sm" color={colors.cobalt} uppercase>
          {t('home.seeAll')}
        </TiaText>
      </View>
      {loading ? (
        <View style={styles.skeletonRow}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={styles.skeletonCard} />
          ))}
        </View>
      ) : (
        <FlatList
          horizontal
          data={sortedPlaces}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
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
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing[24],
    paddingBottom: spacing[32],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: spacing[20],
    marginBottom: spacing[12],
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
    paddingBottom: spacing[8],
  },
  list: {
    paddingHorizontal: spacing[20],
    gap: spacing[12],
  },
  skeletonRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing[20],
    gap: spacing[12],
  },
  skeletonCard: {
    width: 180,
    height: 220,
    borderRadius: 4,
    backgroundColor: colors.ink + '10',
  },
});
