import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <>
      <StatusBar style="dark" />
      <LinearGradient
        colors={[Colors.primaryLight, Colors.white]}
        style={styles.container}
      >
      <View style={styles.content}>
        <Text style={styles.emoji}>🌸</Text>
        <Text style={styles.title}>Welcome to Blossom</Text>
        <Text style={styles.subtitle}>
          Grow your relationship one day at a time through daily connection,
          fun activities, and shared moments.
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Get Started"
          onPress={() => router.push('/(onboarding)/couple-type')}
          size="large"
        />
      </View>
    </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: Spacing.xl,
    paddingTop: 80,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textLight,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
  },
});

