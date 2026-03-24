import { Pressable, View, StyleSheet, ViewStyle } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';
import { TiaPhoto } from './tia-photo';
import { TiaShadow } from './tia-shadow';

type TiaCardProps = {
  id: string;
  name: string;
  category: string;
  neighborhood?: string;
  emoji?: string;
  imageUrl?: string;
  colorBlock?: string;
  tiaApproved?: boolean;
  href?: string;
  style?: ViewStyle;
};

export const TiaCard = ({
  id,
  name,
  category,
  neighborhood,
  emoji,
  imageUrl,
  colorBlock = colors.cobalt,
  tiaApproved = false,
  href,
  style,
}: TiaCardProps) => {
  const content = (
    <View style={[styles.card, style]}>
      <TiaPhoto
        slot={`place-card-${id}`}
        src={imageUrl ?? `https://picsum.photos/300/240?random=${id}`}
        width="100%"
        height={240}
        overlay={colorBlock}
        overlayOpacity={0.25}
        risograph
        alt={`${name} - ${category}`}
      />
      {/* Dark gradient at bottom for text legibility */}
      <View style={styles.gradient} />
      {/* Content overlay */}
      <View style={styles.overlay}>
        {tiaApproved && (
          <View style={styles.badge}>
            <TiaText variant="labelHeavy" size="xs" color={colors.cream} uppercase>
              TIA
            </TiaText>
          </View>
        )}
        <View style={styles.bottom}>
          <TiaText variant="display" size="lg" color={colors.cream} numberOfLines={2}>
            {name}
          </TiaText>
          <TiaText variant="label" size="xs" color={colors.cream + 'B3'}>
            {neighborhood ? `${neighborhood} · ${category}` : category}
          </TiaText>
        </View>
      </View>
    </View>
  );

  const wrapped = (
    <TiaShadow variant="standard">
      {content}
    </TiaShadow>
  );

  if (href) {
    return (
      <Link href={href as never} asChild>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
          {wrapped}
        </Pressable>
      </Link>
    );
  }

  return wrapped;
};

const styles = StyleSheet.create({
  card: {
    borderWidth: borders.width,
    borderColor: borders.color,
    backgroundColor: colors.ink,
    overflow: 'hidden',
    width: 200,
    height: 240,
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: colors.night,
    opacity: 0.7,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    padding: spacing[12],
  },
  badge: {
    alignSelf: 'flex-end',
    backgroundColor: colors.tomato,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[8],
    borderWidth: borders.width,
    borderColor: borders.color,
  },
  bottom: {
    gap: spacing[4],
  },
});
