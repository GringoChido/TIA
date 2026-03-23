import { View, ScrollView, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { sampleForSale } from '@/src/data/locals-seed';

export const ForSaleSection = () => {
  const { t } = useTranslation();
  return (
    <ScrollView style={styles.container}>
      <TiaText variant="body" size="sm" color={colors.ink + '80'} style={styles.note}>
        SMA real estate market: 46% increase in sales volume (2025). Colonial homes near Centro in highest demand.
      </TiaText>
      {sampleForSale.map((prop) => (
        <View key={prop.id} style={styles.card}>
          <TiaPhoto slot={`sale-${prop.id}`} src={`https://picsum.photos/600/200?random=sale${prop.id}`} width="100%" height={200} alt={prop.type} borderRadius={4} />
          <View style={styles.body}>
            <View style={styles.row}>
              <TiaBadge label={prop.type} color={colors.tomato} textColor={colors.cream} />
              <TiaBadge label={prop.style} />
            </View>
            <TiaText variant="display" size="3xl">${prop.price.toLocaleString()} USD</TiaText>
            <View style={styles.row}>
              <TiaText variant="label" size="sm">{prop.sqm} {t('locals.sqm')} / {Math.round(prop.sqm * 10.764)} {t('locals.sqft')}</TiaText>
              {prop.beds > 0 && <TiaText variant="label" size="sm">{prop.beds} {t('locals.beds')} · {prop.baths} {t('locals.baths')}</TiaText>}
            </View>
            <View style={styles.row}>
              {prop.features.map((f) => <TiaBadge key={f} label={f} />)}
            </View>
            <TiaText variant="label" size="xs" color={colors.ink + '80'}>{prop.neighborhood} · {prop.agent}</TiaText>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  note: { padding: spacing[16], fontStyle: 'italic' },
  card: { marginHorizontal: spacing[16], marginBottom: spacing[16], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, overflow: 'hidden', backgroundColor: colors.cream },
  body: { padding: spacing[16], gap: spacing[8] },
  row: { flexDirection: 'row', gap: spacing[8], alignItems: 'center', flexWrap: 'wrap' },
});
