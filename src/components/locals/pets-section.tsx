import { View, ScrollView, Pressable, StyleSheet, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { samplePets } from '@/src/data/locals-seed';

export const PetsSection = () => {
  const { t } = useTranslation();
  return (
    <ScrollView style={styles.container}>
      {samplePets.map((pet) => (
        <View key={pet.id} style={[styles.card, pet.section === 'lost' && styles.urgent]}>
          <TiaPhoto slot={`pet-${pet.id}`} src={`https://picsum.photos/600/180?random=pet${pet.id}`} width="100%" height={180} alt={pet.name} borderRadius={4} />
          <View style={styles.body}>
            <View style={styles.row}>
              <TiaBadge label={pet.section === 'lost' ? 'LOST' : 'ADOPT'} color={pet.section === 'lost' ? colors.tomato : colors.cobalt} textColor={colors.cream} />
              <TiaText variant="label" size="sm" color={colors.ink + '80'}>{pet.species} · {pet.breed}</TiaText>
            </View>
            <TiaText variant="display" size="xl">{pet.name}</TiaText>
            {pet.age && <TiaText variant="body" size="sm" color={colors.ink + '80'}>Age: {pet.age}</TiaText>}
            <TiaText variant="body" size="md" style={styles.desc}>{pet.description}</TiaText>
            {pet.rescueOrg ? <TiaText variant="label" size="xs" color={colors.cobalt}>{pet.rescueOrg}</TiaText> : null}
            <Pressable style={styles.contactBtn} onPress={() => Linking.openURL(`tel:${pet.contact}`)}>
              <TiaText variant="label" size="sm" color={colors.cream} uppercase>{t('locals.contact')}</TiaText>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  card: { marginHorizontal: spacing[16], marginTop: spacing[16], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, overflow: 'hidden', backgroundColor: colors.cream },
  urgent: { borderColor: colors.tomato, borderWidth: 3 },
  body: { padding: spacing[16], gap: spacing[8] },
  row: { flexDirection: 'row', gap: spacing[8], alignItems: 'center', flexWrap: 'wrap' },
  desc: { lineHeight: 22, color: colors.ink + 'CC' },
  contactBtn: { backgroundColor: colors.cobalt, paddingVertical: spacing[8], paddingHorizontal: spacing[16], borderRadius: borders.radius.md, borderWidth: borders.width, borderColor: borders.color, alignSelf: 'flex-start' },
});
