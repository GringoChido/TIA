import { View, ScrollView, Pressable, StyleSheet, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { sampleRentals } from '@/src/data/locals-seed';

type Props = {
  rentalTab: 'long-term' | 'vacation';
  onTabChange: (tab: 'long-term' | 'vacation') => void;
};

export const RentalsSection = ({ rentalTab, onTabChange }: Props) => {
  const { t } = useTranslation();
  const filtered = sampleRentals.filter((r) => r.type === rentalTab);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.tabs}>
        <TiaChip label={t('locals.longTerm')} active={rentalTab === 'long-term'} onPress={() => onTabChange('long-term')} />
        <TiaChip label={t('locals.vacation')} active={rentalTab === 'vacation'} onPress={() => onTabChange('vacation')} />
      </View>
      {filtered.map((rental) => (
        <View key={rental.id} style={styles.card}>
          <TiaPhoto slot={`rental-${rental.id}`} src={`https://picsum.photos/600/200?random=${rental.id}`} width="100%" height={200} alt={rental.description} borderRadius={4} />
          <View style={styles.body}>
            <View style={styles.row}>
              <TiaBadge label={rental.propertyType} color={colors.cobalt} textColor={colors.cream} />
              {rental.isOwnerDirect && <TiaBadge label={t('locals.ownerDirect')} color={colors.marigold} />}
            </View>
            <TiaText variant="display" size="3xl">${rental.priceUsd.toLocaleString()}{rentalTab === 'long-term' ? t('locals.perMonth') : '/night'}</TiaText>
            <View style={styles.row}>
              {rental.bedrooms > 0 && <TiaText variant="label" size="sm">{rental.bedrooms} {t('locals.beds')}</TiaText>}
              <TiaText variant="label" size="sm">{rental.bathrooms} {t('locals.baths')}</TiaText>
              {rental.furnished && <TiaBadge label={t('locals.furnished')} />}
              {rental.petFriendly && <TiaBadge label={t('locals.petFriendly')} />}
              {rental.pool && <TiaBadge label={t('locals.pool')} />}
            </View>
            <TiaText variant="body" size="md" numberOfLines={3} style={styles.desc}>{rental.description}</TiaText>
            <View style={styles.footer}>
              <TiaText variant="label" size="xs" color={colors.ink + '80'}>{rental.neighborhood} · {rental.walkToJardin} {t('locals.minToJardin')}</TiaText>
              <Pressable style={styles.waBtn} onPress={() => Linking.openURL(`https://wa.me/${rental.contactWhatsapp.replace('+', '')}`)}>
                <TiaText variant="label" size="sm" color={colors.cream} uppercase>{t('locals.whatsapp')}</TiaText>
              </Pressable>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  tabs: { flexDirection: 'row', gap: spacing[8], padding: spacing[16] },
  card: { marginHorizontal: spacing[16], marginBottom: spacing[16], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, overflow: 'hidden', backgroundColor: colors.cream },
  body: { padding: spacing[16], gap: spacing[8] },
  row: { flexDirection: 'row', gap: spacing[8], alignItems: 'center', flexWrap: 'wrap' },
  desc: { lineHeight: 22, color: colors.ink + 'CC' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing[4] },
  waBtn: { backgroundColor: '#25D366', paddingVertical: spacing[8], paddingHorizontal: spacing[16], borderRadius: borders.radius.md, borderWidth: borders.width, borderColor: borders.color },
});
