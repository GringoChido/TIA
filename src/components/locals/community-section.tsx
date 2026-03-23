import { useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import { TiaBadge } from '@/src/components/ui/tia-badge';
import { samplePosts, newcomerChecklist, sampleGroups } from '@/src/data/locals-seed';

const badgeColors: Record<string, string> = {
  sale: colors.cobalt, free: colors.marigold, wanted: colors.tomato,
  rides: colors.cobalt, housing: colors.cobalt, general: colors.ink,
};

export const CommunitySection = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'bulletin' | 'newcomers' | 'groups'>('bulletin');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.tabs}>
        <TiaChip label={t('locals.bulletin')} active={tab === 'bulletin'} onPress={() => setTab('bulletin')} />
        <TiaChip label={t('locals.newcomers')} active={tab === 'newcomers'} onPress={() => setTab('newcomers')} />
        <TiaChip label={t('locals.groups')} active={tab === 'groups'} onPress={() => setTab('groups')} />
      </View>

      {tab === 'bulletin' && samplePosts.map((post) => (
        <View key={post.id} style={styles.card}>
          <View style={styles.row}>
            <TiaBadge label={post.type.toUpperCase()} color={badgeColors[post.type] ?? colors.ink} textColor={colors.cream} />
            <TiaText variant="body" size="xs" color={colors.ink + '60'}>{post.hoursAgo}h ago · {post.neighborhood}</TiaText>
          </View>
          <TiaText variant="label" size="lg">{post.title}</TiaText>
          <TiaText variant="body" size="md" numberOfLines={3} style={styles.desc}>{post.description}</TiaText>
          <Pressable style={styles.contactBtn} onPress={() => Linking.openURL(`https://wa.me/${post.contact.replace('+', '')}`)}>
            <TiaText variant="label" size="sm" color={colors.cream} uppercase>{t('locals.contact')}</TiaText>
          </Pressable>
        </View>
      ))}

      {tab === 'newcomers' && (
        <View style={styles.checklist}>
          <TiaText variant="display" size="xl" style={styles.checkTitle}>SMA ARRIVAL CHECKLIST</TiaText>
          {newcomerChecklist.map((item) => (
            <View key={item.id} style={styles.checkItem}>
              <TiaText variant="display" size="lg">☐</TiaText>
              <View style={styles.checkText}>
                <TiaText variant="label" size="md">{item.task}</TiaText>
                <TiaText variant="body" size="sm" color={colors.ink + '80'}>{item.detail}</TiaText>
              </View>
            </View>
          ))}
        </View>
      )}

      {tab === 'groups' && (
        <View style={styles.groupList}>
          {sampleGroups.map((group, i) => (
            <View key={i} style={styles.card}>
              <TiaText variant="display" size="lg">{group.name}</TiaText>
              <TiaText variant="body" size="sm" color={colors.ink + '80'}>{group.freq}</TiaText>
              <TiaText variant="body" size="sm" color={colors.ink + '80'}>{group.loc}</TiaText>
              <TiaBadge label={group.lang} />
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  tabs: { flexDirection: 'row', gap: spacing[8], padding: spacing[16] },
  card: { marginHorizontal: spacing[16], marginBottom: spacing[12], borderWidth: borders.width, borderColor: borders.color, borderRadius: borders.radius.md, padding: spacing[16], gap: spacing[8], backgroundColor: colors.cream },
  row: { flexDirection: 'row', gap: spacing[8], alignItems: 'center' },
  desc: { lineHeight: 22, color: colors.ink + 'CC' },
  contactBtn: { backgroundColor: '#25D366', paddingVertical: spacing[8], paddingHorizontal: spacing[16], borderRadius: borders.radius.md, borderWidth: borders.width, borderColor: borders.color, alignSelf: 'flex-start' },
  checklist: { padding: spacing[16] },
  checkTitle: { marginBottom: spacing[16] },
  checkItem: { flexDirection: 'row', gap: spacing[12], paddingVertical: spacing[12], borderBottomWidth: 1, borderBottomColor: colors.ink + '15', alignItems: 'flex-start' },
  checkText: { flex: 1, gap: spacing[2] },
  groupList: { padding: spacing[16], gap: spacing[12] },
});
