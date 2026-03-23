import { View, StyleSheet } from 'react-native';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';

type TiaSkeletonProps = {
  width: number | '100%';
  height: number;
  borderRadius?: number;
};

export const TiaSkeleton = ({ width, height, borderRadius = borders.radius.md }: TiaSkeletonProps) => (
  <View style={[styles.skeleton, { width: width === '100%' ? '100%' : width, height, borderRadius }]} />
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.ink + '0D',
    borderWidth: 1,
    borderColor: colors.ink + '08',
  },
});
