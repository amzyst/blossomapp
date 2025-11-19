import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Card } from '@/components/Card';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';
import { Activity } from '@/types';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

export default function PlayScreen() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [spicyEnabled, setSpicyEnabled] = useState(false);

  useEffect(() => {
    loadActivities();
    loadPreferences();
  }, []);

  const loadActivities = async () => {
    // Mock activities for now
    const mockActivities: Activity[] = [
      {
        id: '1',
        type: 'question',
        title: 'Daily Question',
        description: 'Answer today\'s question together',
        completed: false,
        date: new Date().toISOString(),
      },
      {
        id: '2',
        type: 'photo',
        title: 'Photo Prompt',
        description: 'Share a photo based on the prompt',
        completed: false,
        date: new Date().toISOString(),
      },
      {
        id: '3',
        type: 'draw',
        title: 'Draw Together',
        description: 'Create something together',
        completed: false,
        date: new Date().toISOString(),
      },
      {
        id: '4',
        type: 'thumb-kiss',
        title: 'Thumb Kiss',
        description: 'Synchronize your touch',
        completed: false,
        date: new Date().toISOString(),
      },
    ];
    setActivities(mockActivities);
  };

  const loadPreferences = async () => {
    const preferences = await storage.get<{ spicyContentEnabled: boolean }>(
      StorageKeys.PREFERENCES
    );
    if (preferences) {
      setSpicyEnabled(preferences.spicyContentEnabled);
    }
  };

  const handleActivityPress = async (activity: Activity) => {
    // Mark activity as completed and add flower to garden
    if (!activity.completed) {
      // Add flower to garden
      const flowerType = getRandomFlowerEmoji();
      await addFlowerToGarden(flowerType);
      
      // Update streak
      await updateStreak();
      
      // Mark activity as completed
      const updatedActivities = activities.map((a) =>
        a.id === activity.id ? { ...a, completed: true } : a
      );
      setActivities(updatedActivities);
      
      // Reload activities to show updated state
      loadActivities();
    } else {
      // Navigate to activity detail screen if already completed
      console.log('Activity already completed:', activity);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Play</Text>
          <Text style={styles.subtitle}>
            Daily activities to grow together
          </Text>
        </View>

        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>Today's Activities</Text>
          {activities.map((activity) => (
            <TouchableOpacity
              key={activity.id}
              onPress={() => handleActivityPress(activity)}
            >
              <Card
                variant="elevated"
                style={[
                  styles.activityCard,
                  activity.completed && styles.activityCompleted,
                ]}
              >
                <View style={styles.activityContent}>
                  <Text style={styles.activityEmoji}>
                    {activity.type === 'question' && '❓'}
                    {activity.type === 'photo' && '📸'}
                    {activity.type === 'draw' && '🎨'}
                    {activity.type === 'thumb-kiss' && '👆'}
                    {activity.type === 'card-game' && '🃏'}
                  </Text>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityDescription}>
                      {activity.description}
                    </Text>
                  </View>
                  {activity.completed && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {spicyEnabled && (
          <View style={styles.spicySection}>
            <Text style={styles.sectionTitle}>Hot & Spicy</Text>
            <Card variant="elevated" style={styles.spicyCard}>
              <Text style={styles.spicyEmoji}>🌶️</Text>
              <Text style={styles.spicyTitle}>Spicy Activities</Text>
              <Text style={styles.spicyDescription}>
                Unlock premium spicy content and games
              </Text>
              <TouchableOpacity style={styles.spicyButton}>
                <Text style={styles.spicyButtonText}>Explore</Text>
              </TouchableOpacity>
            </Card>
          </View>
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
  activitiesSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  activityCard: {
    marginBottom: Spacing.md,
  },
  activityCompleted: {
    opacity: 0.6,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityEmoji: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  activityDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
  },
  checkmark: {
    fontSize: 24,
    color: Colors.success,
    fontWeight: 'bold',
  },
  spicySection: {
    marginBottom: Spacing.xl,
  },
  spicyCard: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  spicyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  spicyTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  spicyDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  spicyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    marginTop: Spacing.sm,
  },
  spicyButtonText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600',
  },
});

