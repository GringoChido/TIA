import { ScrollView, StyleSheet, Dimensions } from 'react-native';
import { colors } from '@/src/constants/colors';
import { WordmarkHeader } from '@/src/components/home/wordmark-header';
import { HeroSection } from '@/src/components/home/hero-section';
import { ActionGrid } from '@/src/components/home/action-grid';
import { PapelPicadoBanner } from '@/src/components/decorative/papel-picado-banner';
import { TonightStrip } from '@/src/components/home/tonight-strip';
import { TiasEdit } from '@/src/components/home/tias-edit';
import { BeyondTheCity } from '@/src/components/home/beyond-the-city';
import { TiasPicks } from '@/src/components/home/tias-picks';

const { width: SCREEN_W } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} bounces={false}>
      <WordmarkHeader />
      <HeroSection />
      <PapelPicadoBanner width={SCREEN_W} height={24} />
      <ActionGrid />
      <TonightStrip />
      <TiasEdit />
      <BeyondTheCity />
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
