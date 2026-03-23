import { View, ScrollView, StyleSheet } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { sampleJobs } from '@/src/data/locals-seed';

export const JobsSection = () => (
  <ScrollView style={styles.container}>
    {sampleJobs.map((job) => (
      <View key={job.id} style={styles.card}>
        <TiaText variant="display" size="xl">{job.title}</TiaText>
        <View style={styles.row}>
          <TiaBadge label={job.type} color={job.type === 'Volunteer' ? colors.marigold : colors.cobalt} textColor={job.type === 'Volunteer' ? colors.ink : colors.cream} />
          <TiaText variant="label" size="sm">{job.pay}</TiaText>
        </View>
        <TiaText variant="label" size="sm" color={colors.cobalt}>{job.company}</TiaText>
        <TiaText variant="body" size="md" style={styles.desc}>{job.desc}</TiaText>
        <TiaText variant="body" size="xs" color={colors.ink + '80'}>{job.langs}</TiaText>
      </View>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  card: { marginHorizontal: spacing[16], marginTop: spacing[12], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, padding: spacing[16], gap: spacing[8], backgroundColor: colors.cream },
  row: { flexDirection: 'row', gap: spacing[8], alignItems: 'center' },
  desc: { lineHeight: 22, color: colors.ink + 'CC' },
});
