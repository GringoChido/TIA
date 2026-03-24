import { View, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';

const { width: SCREEN_W } = Dimensions.get('window');
const TILE_SIZE = (SCREEN_W - spacing[20] * 2 - spacing[12]) / 2;

const tiles = [
  {
    key: 'eat',
    label: 'EAT',
    sub: '87 spots curated',
    bg: colors.tomato,
    photo: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&q=80&auto=format',
  },
  {
    key: 'drink',
    label: 'DRINK',
    sub: 'Mezcalerías · Rooftops',
    bg: colors.cobalt,
    photo: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&q=80&auto=format',
  },
  {
    key: 'do',
    label: 'DO',
    sub: 'Adventures · Culture',
    bg: colors.ink,
    photo: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=600&q=80&auto=format',
  },
  {
    key: 'stay',
    label: 'STAY',
    sub: 'Boutique · Luxury',
    bg: colors.marigold,
    photo: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80&auto=format',
  },
] as const;

export const ActionGrid = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <TiaText variant="displayHeavy" size="4xl" color={colors.ink}>
          EXPLORE
        </TiaText>
      </View>
      <View style={styles.grid}>
        {tiles.map((tile) => (
          <TiaShadow key={tile.key} variant="accent" style={styles.tileWrapper}>
            <Pressable style={({ pressed }) => [styles.tile, { opacity: pressed ? 0.9 : 1 }]}>
              <TiaPhoto
                slot={`action-${tile.key}`}
                src={tile.photo}
                width="100%"
                height={TILE_SIZE}
                overlay={tile.bg}
                overlayOpacity={0.7}
                risograph
                alt={tile.label}
                fill
              />
              <View style={[styles.tileContent, { backgroundColor: tile.bg }]}>
                <TiaText variant="labelHeavy" size="4xl" color={tile.key === 'stay' ? colors.ink : colors.cream}>
                  {tile.label}
                </TiaText>
                <TiaText variant="body" size="xs" color={tile.key === 'stay' ? colors.ink + '99' : colors.cream + '99'}>
                  {tile.sub}
                </TiaText>
              </View>
            </Pressable>
          </TiaShadow>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[24],
    paddingBottom: spacing[8],
  },
  titleRow: {
    borderBottomWidth: 4,
    borderBottomColor: colors.ink,
    paddingBottom: spacing[8],
    marginBottom: spacing[16],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[12],
  },
  tileWrapper: {
    width: TILE_SIZE,
    height: TILE_SIZE,
  },
  tile: {
    width: '100%',
    height: '100%',
    borderWidth: borders.width,
    borderColor: colors.ink,
    overflow: 'hidden',
    position: 'relative',
  },
  tileContent: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: spacing[12],
  },
});
