import { View, ScrollView, Pressable, StyleSheet, Linking } from 'react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { sampleServices, serviceCategories } from '@/src/data/locals-seed';

export const ServicesSection = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('ALL');
  const filtered = sampleServices.filter((s) => filter === 'ALL' || s.category === filter);

  return (
    <ScrollView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {serviceCategories.map((cat) => (
          <TiaChip key={cat} label={cat} active={filter === cat} onPress={() => setFilter(cat)} />
        ))}
      </ScrollView>
      {filtered.map((svc) => (
        <View key={svc.id} style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.info}>
              <TiaText variant="display" size="xl">{svc.providerName}</TiaText>
              <View style={styles.badges}>
                <TiaBadge label={svc.category} color={colors.cobalt} textColor={colors.cream} />
                {svc.verified && <TiaBadge label={t('locals.verified')} color={colors.marigold} />}
                {svc.languages.includes('en') && svc.languages.includes('es') && <TiaBadge label={t('locals.bilingual')} color={colors.tomato} textColor={colors.cream} />}
              </View>
            </View>
            <View style={styles.rating}>
              <TiaText variant="display" size="lg" color={colors.marigold}>{'★'.repeat(Math.round(svc.ratingAvg))}</TiaText>
              <TiaText variant="body" size="xs" color={colors.ink + '80'}>{svc.ratingAvg} ({svc.ratingCount})</TiaText>
            </View>
          </View>
          <TiaText variant="body" size="md" style={styles.desc}>{svc.description}</TiaText>
          <View style={styles.footer}>
            <TiaText variant="label" size="sm">{'$'.repeat(svc.priceRange)}</TiaText>
            <Pressable style={styles.waBtn} onPress={() => Linking.openURL(`https://wa.me/${svc.contactWhatsapp.replace('+', '')}`)}>
              <TiaText variant="label" size="sm" color={colors.cream} uppercase>{t('locals.whatsapp')}</TiaText>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  chips: { paddingHorizontal: spacing[16], paddingVertical: spacing[12], gap: spacing[8] },
  card: { marginHorizontal: spacing[16], marginBottom: spacing[12], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, padding: spacing[16], gap: spacing[8], backgroundColor: colors.cream },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  info: { flex: 1, gap: spacing[4] },
  badges: { flexDirection: 'row', gap: spacing[4], flexWrap: 'wrap' },
  rating: { alignItems: 'flex-end' },
  desc: { lineHeight: 22, color: colors.ink + 'CC' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  waBtn: { backgroundColor: '#25D366', paddingVertical: spacing[8], paddingHorizontal: spacing[16], borderRadius: borders.radius.md, borderWidth: borders.width, borderColor: borders.color },
});
