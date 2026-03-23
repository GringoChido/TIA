import { ScrollView, StyleSheet } from 'react-native';
import { colors } from '@/src/constants/colors';
import { WordmarkHeader } from '@/src/components/home/wordmark-header';
import { ModeToggle } from '@/src/components/home/mode-toggle';
import { AskBar } from '@/src/components/home/ask-bar';
import { TonightStrip } from '@/src/components/home/tonight-strip';
import { ExploreChips } from '@/src/components/home/explore-chips';
import { TiasPicks } from '@/src/components/home/tias-picks';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} bounces={false}>
      <WordmarkHeader />
      <ModeToggle />
      <AskBar />
      <TonightStrip />
      <ExploreChips />
      <TiasPicks />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
});
