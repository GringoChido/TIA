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
      <View style={styles.colorBlock}>
        <TiaPhoto
          slot={`place-card-${id}`}
          src={imageUrl ?? `https://picsum.photos/300/160?random=${id}`}
          width="100%"
          height={160}
          overlay={colorBlock}
          risograph
          alt={`${name} - ${category}`}
        />
        {tiaApproved && (
          <View style={styles.badge}>
            <TiaText variant="labelHeavy" size="xs" color={colors.cream} uppercase>
              TIA
            </TiaText>
          </View>
        )}
      </View>
      <View style={styles.body}>
        <TiaText variant="display" size="lg" numberOfLines={2}>
          {name}
        </TiaText>
        <TiaText variant="label" size="xs" color={colors.dust} style={styles.meta}>
          {neighborhood ? `${neighborhood} · ${category}` : category}
        </TiaText>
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
    backgroundColor: colors.cream,
    overflow: 'hidden',
    width: 180,
  },
  colorBlock: {
    height: 160,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: spacing[8],
    right: spacing[8],
    backgroundColor: colors.tomato,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[8],
    borderWidth: borders.width,
    borderColor: borders.color,
  },
  body: {
    padding: spacing[12],
  },
  meta: {
    marginTop: spacing[4],
  },
});
