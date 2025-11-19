import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { CoupleType } from '@/types';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';

export default function CoupleTypeScreen() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<CoupleType | null>(null);

  const handleContinue = async () => {
    if (selectedType) {
      await storage.set(StorageKeys.COUPLE_TYPE, selectedType);
      router.push('/(onboarding)/preferences');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What's your situation?</Text>
        <Text style={styles.subtitle}>
          We'll tailor features to work best for you
        </Text>

        <View style={styles.options}>
          <TouchableOpacity
            onPress={() => setSelectedType('in-person')}
            style={styles.optionWrapper}
          >
            <Card
              variant="elevated"
              style={[
                styles.option,
                selectedType === 'in-person' && styles.optionSelected,
              ]}
            >
              <Text style={styles.optionEmoji}>💑</Text>
              <Text style={styles.optionTitle}>In-Person</Text>
              <Text style={styles.optionDescription}>
                We see each other regularly
              </Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedType('long-distance')}
            style={styles.optionWrapper}
          >
            <Card
              variant="elevated"
              style={[
                styles.option,
                selectedType === 'long-distance' && styles.optionSelected,
              ]}
            >
              <Text style={styles.optionEmoji}>🌍</Text>
              <Text style={styles.optionTitle}>Long Distance</Text>
              <Text style={styles.optionDescription}>
                We're in different places
              </Text>
            </Card>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedType}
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
  options: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  optionWrapper: {
    width: '100%',
  },
  option: {
    alignItems: 'center',
    padding: Spacing.xl,
    minHeight: 160,
    justifyContent: 'center',
  },
  optionSelected: {
    borderWidth: 3,
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  optionEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  optionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  optionDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginTop: Spacing.lg,
  },
});

