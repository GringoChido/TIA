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
  immersive?: boolean;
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
  immersive = false,
}: TiaPhotoProps) => {
  const effectiveOverlayOpacity = risograph ? 0.55 : overlayOpacity;

  return (
    <View
      style={[
        styles.container,
        {
          width: immersive ? '100%' : width === '100%' ? '100%' : width,
          height: immersive ? undefined : height,
          aspectRatio: immersive ? 16 / 9 : undefined,
          borderRadius: immersive ? 0 : borderRadius,
          borderWidth: immersive ? 0 : (borderWidth ?? 0),
          borderColor: borderWidth && !immersive ? borders.color : 'transparent',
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
