import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';

const experiences = [
  {
    id: 'hot-springs',
    name: 'La Gruta Hot Springs',
    detail: '20 min from Centro',
    photo: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80&auto=format',
    overlayColor: colors.sage,
  },
  {
    id: 'horseback',
    name: 'Horseback at Sunset',
    detail: 'Coyote Canyon · 3hr tour',
    photo: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&q=80&auto=format',
    overlayColor: colors.dust,
  },
  {
    id: 'atv',
    name: 'ATV Desert Ride',
    detail: 'Full day adventure',
    photo: 'https://images.unsplash.com/photo-1533727937480-da3a97967e87?w=400&q=80&auto=format',
    overlayColor: colors.tomato,
  },
  {
    id: 'cooking',
    name: 'Cooking with a Maestra',
    detail: '3hr class · Eat what you make',
    photo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80&auto=format',
    overlayColor: colors.marigold,
  },
  {
    id: 'aurora',
    name: 'Fábrica La Aurora',
    detail: '100+ galleries · Free entry',
    photo: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=400&q=80&auto=format',
    overlayColor: colors.cobalt,
  },
  {
    id: 'market',
    name: 'Sunday Market',
    detail: 'Parque Juárez · 8am-2pm',
    photo: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=400&q=80&auto=format',
    overlayColor: colors.sage,
  },
];

export const BeyondTheCity = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <TiaText variant="displayHeavy" size="3xl" color={colors.ink}>
        BEYOND THE CITY
      </TiaText>
    </View>
    <FlatList
      horizontal
      data={experiences}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TiaShadow variant="standard">
          <Pressable style={({ pressed }) => [styles.card, { opacity: pressed ? 0.9 : 1 }]}>
            <TiaPhoto
              slot={`experience-${item.id}`}
              src={item.photo}
              width={200}
              height={280}
              overlay={item.overlayColor}
              overlayOpacity={0.25}
              risograph
              alt={item.name}
            />
            {/* Gradient overlay at bottom */}
            <View style={styles.gradient} />
            {/* Content overlay */}
            <View style={styles.cardContent}>
              <TiaText variant="displayItalic" size="md" color={colors.cream} numberOfLines={2}>
                {item.name}
              </TiaText>
              <TiaText variant="body" size="xs" color={colors.cream + 'B3'}>
                {item.detail}
              </TiaText>
              <View style={styles.exploreRow}>
                <View style={styles.dot} />
                <TiaText variant="label" size="xs" color={colors.cream}>
                  Explore
                </TiaText>
              </View>
            </View>
          </Pressable>
        </TiaShadow>
      )}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing[24],
    paddingBottom: spacing[24],
  },
  header: {
    paddingHorizontal: spacing[20],
    marginBottom: spacing[16],
  },
  list: {
    paddingHorizontal: spacing[20],
    gap: spacing[16],
    paddingBottom: spacing[8],
  },
  card: {
    width: 200,
    height: 280,
    borderWidth: borders.width,
    borderColor: colors.ink,
    overflow: 'hidden',
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
    backgroundColor: colors.night,
    opacity: 0.8,
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing[12],
    gap: spacing[4],
  },
  exploreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    marginTop: spacing[4],
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.tomato,
  },
});
