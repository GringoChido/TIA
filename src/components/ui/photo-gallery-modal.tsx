import { useRef, useCallback } from 'react';
import { View, Modal, Pressable, FlatList, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';
import { TiaText } from './tia-text';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

type PhotoGalleryModalProps = {
  visible: boolean;
  photos: string[];
  initialIndex: number;
  onClose: () => void;
  placeName: string;
};

export const PhotoGalleryModal = ({
  visible,
  photos,
  initialIndex,
  onClose,
  placeName,
}: PhotoGalleryModalProps) => {
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: SCREEN_W,
      offset: SCREEN_W * index,
      index,
    }),
    [],
  );

  return (
    <Modal
      visible={visible}
      animationType="fade"
      presentationStyle="fullScreen"
      statusBarTranslucent
    >
      <View style={styles.container}>
        {/* Photos */}
        <FlatList
          ref={flatListRef}
          data={photos}
          horizontal
          pagingEnabled
          initialScrollIndex={initialIndex}
          getItemLayout={getItemLayout}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, idx) => String(idx)}
          renderItem={({ item: photoUrl }) => (
            <View style={styles.slide}>
              <Image
                source={{ uri: photoUrl }}
                style={styles.fullImage}
                contentFit="contain"
                transition={200}
              />
            </View>
          )}
        />

        {/* Header overlay */}
        <View style={[styles.header, { paddingTop: insets.top + spacing[8] }]}>
          <TiaText variant="labelHeavy" size="sm" color={colors.cream} numberOfLines={1}>
            {placeName}
          </TiaText>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <TiaText variant="labelHeavy" size="lg" color={colors.cream}>
              ✕
            </TiaText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.night,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[12],
    backgroundColor: colors.night + '80',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slide: {
    width: SCREEN_W,
    height: SCREEN_H,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: SCREEN_W,
    height: SCREEN_H * 0.75,
  },
});
