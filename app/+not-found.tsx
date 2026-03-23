import { Link, Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { TiaText } from '@/src/components/ui/tia-text';
import { colors } from '@/src/constants/colors';
import { spacing } from '@/src/constants/spacing';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <TiaText variant="display" size="3xl">404</TiaText>
        <TiaText variant="body" size="lg" style={styles.text}>
          This screen doesn't exist.
        </TiaText>
        <Link href="/" style={styles.link}>
          <TiaText variant="label" size="md" color={colors.cobalt}>
            Go to home screen
          </TiaText>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[20],
    backgroundColor: colors.cream,
  },
  text: {
    marginTop: spacing[8],
  },
  link: {
    marginTop: spacing[16],
  },
});
