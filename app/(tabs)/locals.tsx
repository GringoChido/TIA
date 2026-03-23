import { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { RentalsSection } from '@/src/components/locals/rentals-section';
import { ServicesSection } from '@/src/components/locals/services-section';
import { PetsSection } from '@/src/components/locals/pets-section';
import { ForSaleSection } from '@/src/components/locals/for-sale-section';
import { CommunitySection } from '@/src/components/locals/community-section';
import { JobsSection } from '@/src/components/locals/jobs-section';

type LocalsCategory = 'rentals' | 'forSale' | 'pets' | 'services' | 'jobs' | 'community';

const categories: { key: LocalsCategory; icon: string; color: string }[] = [
  { key: 'rentals', icon: '🏠', color: colors.cobalt },
  { key: 'forSale', icon: '🔑', color: colors.tomato },
  { key: 'pets', icon: '🐕', color: colors.marigold },
  { key: 'services', icon: '🔧', color: colors.cobalt },
  { key: 'jobs', icon: '💼', color: colors.tomato },
  { key: 'community', icon: '👋', color: colors.marigold },
];

export default function LocalsScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [active, setActive] = useState<LocalsCategory | null>(null);
  const [rentalTab, setRentalTab] = useState<'long-term' | 'vacation'>('long-term');

  if (active) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <View style={styles.sectionHeader}>
          <Pressable onPress={() => setActive(null)}>
            <TiaText variant="display" size="xl" color={colors.cream}>←</TiaText>
          </Pressable>
          <TiaText variant="display" size="3xl" color={colors.cream}>
            {t(`locals.${active}`)}
          </TiaText>
        </View>
        {active === 'rentals' && <RentalsSection rentalTab={rentalTab} onTabChange={setRentalTab} />}
        {active === 'services' && <ServicesSection />}
        {active === 'pets' && <PetsSection />}
        {active === 'forSale' && <ForSaleSection />}
        {active === 'community' && <CommunitySection />}
        {active === 'jobs' && <JobsSection />}
      </View>
    );
  }

  return (
    <ScrollView style={[styles.screen, { paddingTop: insets.top }]} bounces={false}>
      <View style={styles.hero}>
        <TiaPhoto slot="locals-hero" src="https://picsum.photos/1400/300?random=locals" width="100%" height={300} overlay={colors.marigold} overlayOpacity={0.8} alt="SMA community" fill />
        <View style={styles.heroContent}>
          <TiaText variant="display" color={colors.tomato} style={styles.heroTitle}>LOCALS</TiaText>
          <TiaText variant="label" size="sm" color={colors.ink + '70'} uppercase style={styles.heroSub}>{t('locals.subtitle')}</TiaText>
        </View>
      </View>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <Pressable key={cat.key} style={[styles.tile, { backgroundColor: cat.color }]} onPress={() => setActive(cat.key)}>
            <TiaText size="4xl" style={styles.tileIcon}>{cat.icon}</TiaText>
            <TiaText variant="display" size="xl" color={colors.cream}>{t(`locals.${cat.key}`)}</TiaText>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: { height: 220, position: 'relative', overflow: 'hidden', justifyContent: 'flex-end' },
  heroContent: { paddingHorizontal: spacing[20], paddingBottom: spacing[16] },
  heroTitle: { fontSize: 72, lineHeight: 72 * 0.82, letterSpacing: -2 },
  heroSub: { letterSpacing: 2, marginTop: spacing[4] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: spacing[16], gap: spacing[12] },
  tile: { width: '47%', height: 120, borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, padding: spacing[16], justifyContent: 'flex-end', gap: spacing[4] },
  tileIcon: { position: 'absolute', top: spacing[12], right: spacing[12] },
  sectionHeader: { backgroundColor: colors.ink, paddingHorizontal: spacing[20], paddingVertical: spacing[16], flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
});
