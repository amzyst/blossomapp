import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

export default function ThumbKissGameScreen() {
  const router = useRouter();
  const [isTouching, setIsTouching] = useState(false);
  const [partnerTouching, setPartnerTouching] = useState(false);
  const [synchronized, setSynchronized] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isTouching) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isTouching]);

  const startCountdown = () => {
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTouchStart = () => {
    if (countdown === null) {
      startCountdown();
      return;
    }

    setIsTouching(true);
    
    // Simulate partner touching (in real app, this would sync)
    setTimeout(() => {
      setPartnerTouching(true);
      if (isTouching) {
        setSynchronized(true);
        Alert.alert('Perfect sync! 💕', 'You touched at the same time!');
      }
    }, 500);
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
    setPartnerTouching(false);
    setSynchronized(false);
  };

  const handleComplete = async () => {
    if (!synchronized) {
      Alert.alert('Try again!', 'Touch at the same time as your partner!');
      return;
    }

    // Add flower to garden
    const flowerType = getRandomFlowerEmoji();
    await addFlowerToGarden(flowerType);
    
    // Update streak
    await updateStreak();
    
    Alert.alert('Great job! 🌸', 'You earned a flower for your garden!', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Thumb Kiss</Text>
          <Text style={styles.subtitle}>Synchronize your touch</Text>
        </View>

        <Card variant="elevated" style={styles.instructionCard}>
          <Text style={styles.instructionText}>
            {countdown === null
              ? 'Tap the button when you\'re both ready, then touch at the same time!'
              : countdown > 0
              ? `Get ready... ${countdown}`
              : 'Touch now! 👆'}
          </Text>
        </Card>

        <Card variant="elevated" style={styles.touchCard}>
          <View style={styles.touchArea}>
            <Animated.View
              style={[
                styles.touchButton,
                {
                  transform: [{ scale: pulseAnim }],
                  backgroundColor: synchronized
                    ? Colors.success
                    : isTouching
                    ? Colors.primary
                    : Colors.border,
                },
              ]}
            >
              <TouchableOpacity
                style={styles.touchButtonInner}
                onPressIn={handleTouchStart}
                onPressOut={handleTouchEnd}
                activeOpacity={0.8}
              >
                <Text style={styles.touchEmoji}>
                  {synchronized ? '💕' : isTouching ? '👆' : '👋'}
                </Text>
                <Text style={styles.touchText}>
                  {synchronized
                    ? 'Perfect!'
                    : isTouching
                    ? 'Touching...'
                    : 'Touch Here'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          <View style={styles.statusContainer}>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>You</Text>
              <View
                style={[
                  styles.statusIndicator,
                  isTouching && styles.statusIndicatorActive,
                ]}
              />
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Partner</Text>
              <View
                style={[
                  styles.statusIndicator,
                  partnerTouching && styles.statusIndicatorActive,
                ]}
              />
            </View>
          </View>
        </Card>

        {synchronized && (
          <Card variant="elevated" style={styles.completeCard}>
            <Text style={styles.completeText}>✨ Perfect synchronization!</Text>
            <Button
              title="Complete Activity"
              onPress={handleComplete}
              variant="primary"
              style={styles.completeButton}
            />
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: Spacing.sm,
  },
  backButtonText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textLight,
  },
  instructionCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  instructionText: {
    ...Typography.body,
    color: Colors.text,
    textAlign: 'center',
  },
  touchCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  touchArea: {
    width: '100%',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  touchButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  touchButtonInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  touchEmoji: {
    fontSize: 64,
    marginBottom: Spacing.sm,
  },
  touchText: {
    ...Typography.h3,
    color: Colors.white,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statusItem: {
    alignItems: 'center',
  },
  statusLabel: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    marginBottom: Spacing.xs,
  },
  statusIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.border,
  },
  statusIndicatorActive: {
    backgroundColor: Colors.success,
  },
  completeCard: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  completeText: {
    ...Typography.h3,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  completeButton: {
    marginTop: Spacing.sm,
  },
});

