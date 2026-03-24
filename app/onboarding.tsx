import { useState, useRef } from 'react';
import { View, FlatList, Pressable, StyleSheet, Dimensions, ViewToken } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaPhoto } from '@/src/components/ui/tia-photo';
import { TiaShadow } from '@/src/components/ui/tia-shadow';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    photo: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1200&q=85&auto=format',
    headline: 'FIND THE',
    headlineAccent: 'SOUL.',
    overlay: colors.tomato,
  },
  {
    id: '2',
    photo: 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=1200&q=85&auto=format',
    headline: 'KNOW WHERE',
    headlineAccent: 'TO GO.',
    sub: '87 curated spots. Zero tourist traps.',
    overlay: colors.cobalt,
  },
  {
    id: '3',
    photo: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1200&q=85&auto=format',
    headline: 'ASK TIA',
    headlineAccent: 'ANYTHING.',
    sub: 'Your local friend. Always here.',
    overlay: colors.marigold,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const completeOnboarding = async () => {
    await AsyncStorage.setItem('tia_onboarded', 'true');
    router.replace('/(tabs)');
  };

  const isLastSlide = activeIndex === slides.length - 1;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <TiaPhoto
              slot={`onboarding-${item.id}`}
              src={item.photo}
              width={SCREEN_W}
              height={SCREEN_H}
              overlay={item.overlay}
              overlayOpacity={0.6}
              risograph
              alt={item.headline}
              fill
            />
            <View style={styles.slideContent}>
              <TiaText variant="displayHeavy" color={colors.cream} style={styles.headline}>
                {item.headline}
              </TiaText>
              <TiaText variant="displayItalic" color={colors.cream} style={styles.headline}>
                {item.headlineAccent}
              </TiaText>
              {item.sub && (
                <TiaText variant="body" size="lg" color={colors.cream + 'CC'} style={styles.sub}>
                  {item.sub}
                </TiaText>
              )}
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === activeIndex && styles.dotActive]}
            />
          ))}
        </View>

        {isLastSlide ? (
          <TiaShadow variant="featured">
            <Pressable onPress={completeOnboarding} style={styles.ctaButton}>
              <TiaText variant="labelHeavy" size="lg" color={colors.cream} uppercase>
                LET'S GO →
              </TiaText>
            </Pressable>
          </TiaShadow>
        ) : (
          <Pressable
            onPress={() => {
              flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
            }}>
            <TiaText variant="label" size="md" color={colors.cream} uppercase>
              NEXT →
            </TiaText>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.night,
  },
  slide: {
    width: SCREEN_W,
    height: SCREEN_H,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  slideContent: {
    padding: spacing[32],
    paddingBottom: spacing[64] + 100,
  },
  headline: {
    fontSize: 56,
    lineHeight: 56,
    letterSpacing: -2,
  },
  sub: {
    marginTop: spacing[12],
    maxWidth: 280,
  },
  footer: {
    position: 'absolute',
    bottom: spacing[48],
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: spacing[24],
  },
  dots: {
    flexDirection: 'row',
    gap: spacing[8],
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: colors.cream + '40',
  },
  dotActive: {
    backgroundColor: colors.cream,
    width: 24,
  },
  ctaButton: {
    backgroundColor: colors.tomato,
    paddingVertical: spacing[16],
    paddingHorizontal: spacing[40],
    borderWidth: borders.width,
    borderColor: colors.ink,
  },
});
