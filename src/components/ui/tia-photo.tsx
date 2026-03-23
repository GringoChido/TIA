import { View, Image, StyleSheet } from 'react-native';
import { borders } from '@/src/constants/borders';

type TiaPhotoProps = {
  slot: string;
  src: string;
  width: number | '100%';
  height: number;
  overlay?: string;
  overlayOpacity?: number;
  alt: string;
  borderRadius?: number;
  borderWidth?: number;
  fill?: boolean;
};

export const TiaPhoto = ({
  slot,
  src,
  width,
  height,
  overlay,
  overlayOpacity = 0.4,
  alt,
  borderRadius = 0,
  borderWidth,
  fill = false,
}: TiaPhotoProps) => (
  <View
    style={[
      styles.container,
      {
        width: width === '100%' ? '100%' : width,
        height,
        borderRadius,
        borderWidth: borderWidth ?? 0,
        borderColor: borderWidth ? borders.color : 'transparent',
      },
      fill && styles.fill,
    ]}
    // @ts-expect-error — data attribute for web CMS slot identification
    dataSet={{ photoSlot: slot }}
    accessibilityLabel={alt}>
    <Image
      source={{ uri: src }}
      style={[styles.image, { borderRadius }]}
      resizeMode="cover"
      accessibilityLabel={alt}
    />
    {overlay && (
      <View
        style={[
          styles.overlay,
          {
            backgroundColor: overlay,
            opacity: overlayOpacity,
            borderRadius,
          },
        ]}
      />
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
