import { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';
import { RentalsSection } from '@/src/components/locals/rentals-section';
import { ServicesSection } from '@/src/components/locals/services-section';
import { PetsSection } from '@/src/components/locals/pets-section';
import { ForSaleSection } from '@/src/components/locals/for-sale-section';
import { CommunitySection } from '@/src/components/locals/community-section';
import { JobsSection } from '@/src/components/locals/jobs-section';

type LocalsCategory = 'rentals' | 'forSale' | 'pets' | 'services' | 'jobs' | 'community';

const categories: { key: LocalsCategory; icon: string; color: string; photo: string }[] = [
  { key: 'rentals', icon: '🏠', color: colors.tomato, photo: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=300&q=80&auto=format' },
  { key: 'forSale', icon: '🔑', color: colors.cobalt, photo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80&auto=format' },
  { key: 'pets', icon: '🐕', color: colors.sage, photo: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=300&q=80&auto=format' },
  { key: 'services', icon: '🔧', color: colors.ink, photo: 'https://images.unsplash.com/photo-1556742521-9713bf272865?w=300&q=80&auto=format' },
  { key: 'jobs', icon: '💼', color: colors.marigold, photo: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=300&q=80&auto=format' },
  { key: 'community', icon: '👋', color: colors.dust, photo: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=300&q=80&auto=format' },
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
          <Pressable onPress={() => setActive(null)} style={styles.backBtn}>
            <TiaText variant="labelHeavy" size="md" color={colors.cream}>←</TiaText>
          </Pressable>
          <TiaText variant="displayHeavy" size="3xl" color={colors.cream}>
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
        <TiaPhoto
          slot="locals-hero"
          src="https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=1200&q=85&auto=format"
          width="100%"
          height={220}
          overlay={colors.cobalt}
          overlayOpacity={0.65}
          risograph
          alt="SMA community"
          fill
        />
        <View style={styles.heroContent}>
          <TiaText variant="wordmark" color={colors.cream} style={styles.heroTitle}>LOCALS</TiaText>
          <TiaText variant="label" size="xs" color={colors.cream + '99'} uppercase style={styles.heroSub}>
            {t('locals.subtitle')}
          </TiaText>
        </View>
      </View>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <TiaShadow key={cat.key} variant="accent" style={styles.tileWrapper}>
            <Pressable
              style={({ pressed }) => [styles.tile, { opacity: pressed ? 0.9 : 1 }]}
              onPress={() => setActive(cat.key)}>
              <TiaPhoto
                slot={`locals-tile-${cat.key}`}
                src={cat.photo}
                width="100%"
                height={120}
                overlay={cat.color}
                overlayOpacity={0.7}
                risograph
                alt={t(`locals.${cat.key}`)}
                fill
              />
              <View style={styles.tileContent}>
                <TiaText size="3xl" style={styles.tileIcon}>{cat.icon}</TiaText>
                <TiaText variant="labelHeavy" size="xl" color={colors.cream}>
                  {t(`locals.${cat.key}`)}
                </TiaText>
              </View>
            </Pressable>
          </TiaShadow>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: { height: 220, position: 'relative', overflow: 'hidden', justifyContent: 'flex-end' },
  heroContent: { paddingHorizontal: spacing[20], paddingBottom: spacing[16] },
  heroTitle: { fontSize: 72, lineHeight: 72, letterSpacing: -2 },
  heroSub: { letterSpacing: 2, marginTop: spacing[4] },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing[16],
    gap: spacing[12],
  },
  tileWrapper: {
    width: '47%',
    height: 120,
  },
  tile: {
    width: '100%',
    height: '100%',
    borderWidth: borders.width,
    borderColor: borders.color,
    overflow: 'hidden',
    position: 'relative',
  },
  tileContent: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: spacing[12],
    gap: spacing[4],
  },
  tileIcon: { position: 'absolute', top: spacing[12], right: spacing[12] },
  backBtn: {
    borderWidth: borders.width,
    borderColor: colors.cream + '30',
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[12],
  },
  sectionHeader: {
    backgroundColor: colors.ink,
    paddingHorizontal: spacing[20],
    paddingVertical: spacing[16],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    borderBottomWidth: 4,
    borderBottomColor: colors.ink,
  },
});
