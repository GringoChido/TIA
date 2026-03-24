import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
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
  risograph?: boolean;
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
  risograph = false,
}: TiaPhotoProps) => {
  const effectiveOverlayOpacity = risograph ? 0.55 : overlayOpacity;

  return (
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
        contentFit="cover"
        transition={300}
        accessibilityLabel={alt}
      />
      {risograph && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: '#000000',
              opacity: 0.35,
              borderRadius,
            },
          ]}
        />
      )}
      {overlay && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: overlay,
              opacity: effectiveOverlayOpacity,
              borderRadius,
            },
          ]}
        />
      )}
    </View>
  );
};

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
