import { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';

export default function PreferencesScreen() {
  const router = useRouter();
  const [spicyContentEnabled, setSpicyContentEnabled] = useState(false);

  const handleContinue = async () => {
    const preferences = {
      spicyContentEnabled,
    };
    await storage.set(StorageKeys.PREFERENCES, preferences);
    router.push('/(onboarding)/boundaries');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Set Your Preferences</Text>
        <Text style={styles.subtitle}>
          Customize your Blossom experience
        </Text>

        <Card variant="elevated" style={styles.preferenceCard}>
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceInfo}>
              <Text style={styles.preferenceTitle}>Hot & Spicy Content</Text>
              <Text style={styles.preferenceDescription}>
                Enable optional spicy activities and questions
              </Text>
            </View>
            <Switch
              value={spicyContentEnabled}
              onValueChange={setSpicyContentEnabled}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.white}
            />
          </View>
        </Card>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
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
    paddingTop: 60,
  },
  content: {
    flex: 1,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textLight,
    marginBottom: Spacing.xl,
  },
  preferenceCard: {
    marginTop: Spacing.lg,
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  preferenceInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  preferenceTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  preferenceDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
  },
  buttonContainer: {
    width: '100%',
    marginTop: Spacing.lg,
  },
});

