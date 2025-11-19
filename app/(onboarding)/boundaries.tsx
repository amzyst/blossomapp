import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';

export default function BoundariesScreen() {
  const router = useRouter();

  const handleComplete = async () => {
    await storage.set(StorageKeys.ONBOARDING_COMPLETE, true);
    router.replace('/(tabs)/garden');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🌱</Text>
        <Text style={styles.title}>You're All Set!</Text>
        <Text style={styles.subtitle}>
          Remember: You can always adjust your preferences and boundaries in
          settings. Your relationship garden is ready to grow!
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Start Growing"
          onPress={handleComplete}
          size="large"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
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

