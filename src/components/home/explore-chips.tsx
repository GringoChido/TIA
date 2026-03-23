import { View, ScrollView, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';

const categories = ['eat', 'drink', 'do', 'stay', 'events'] as const;

type ExploreChipsProps = {
  activeCategory?: string;
  onSelect?: (category: string) => void;
};

export const ExploreChips = ({ activeCategory, onSelect }: ExploreChipsProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <TiaText variant="display" size="2xl" style={styles.title}>
        {t('home.explore')}
      </TiaText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((cat) => (
          <TiaChip
            key={cat}
            label={t(`categories.${cat}`)}
            active={activeCategory === cat}
            onPress={() => onSelect?.(cat)}
            activeColor={colors.cobalt}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing[24],
  },
  title: {
    paddingHorizontal: spacing[20],
    marginBottom: spacing[12],
  },
  chips: {
    paddingHorizontal: spacing[20],
    gap: spacing[8],
  },
});
