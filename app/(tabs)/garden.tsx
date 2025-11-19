import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Card } from '@/components/Card';
import { GrowingPlant, getPlantStage, PlantStage } from '@/components/GrowingPlant';
import { GardenView } from '@/components/GardenView';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';
import { StreakData, GardenData } from '@/types';
import { checkAndAddMatureFlower } from '@/utils/gardenHelpers';

export default function GardenScreen() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: '',
  });
  const [gardenData, setGardenData] = useState<GardenData>({
    flowers: [],
    decorations: [],
    level: 1,
    experience: 0,
  });
  const [previousStage, setPreviousStage] = useState<PlantStage>('seed');
  const [hasAddedMatureFlower, setHasAddedMatureFlower] = useState(false);

  useEffect(() => {
    loadGardenData();
    
    // Refresh data when screen comes into focus
    const interval = setInterval(() => {
      loadGardenData();
    }, 2000); // Refresh every 2 seconds
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Check if plant reached mature stage and add flower
    const currentStage = getPlantStage(streakData, gardenData);
    if (previousStage !== currentStage) {
      // Reset the flag when stage changes
      if (currentStage !== 'mature') {
        setHasAddedMatureFlower(false);
      }
      
      // Only add flower if transitioning TO mature stage and haven't added one yet
      if (previousStage !== 'mature' && currentStage === 'mature' && !hasAddedMatureFlower) {
        checkAndAddMatureFlower(previousStage, currentStage, gardenData).then((newGarden) => {
          if (newGarden) {
            setGardenData(newGarden);
            setHasAddedMatureFlower(true);
          }
        });
      }
      setPreviousStage(currentStage);
    }
  }, [streakData, gardenData, previousStage, hasAddedMatureFlower]);

  const loadGardenData = async () => {
    const streak = await storage.get<StreakData>(StorageKeys.STREAK_DATA);
    const garden = await storage.get<GardenData>(StorageKeys.GARDEN_DATA);
    
    if (streak) setStreakData(streak);
    if (garden) {
      setGardenData(garden);
      // Update previous stage based on current data
      const currentStage = getPlantStage(streak || streakData, garden);
      setPreviousStage(currentStage);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Your Garden</Text>
          <Text style={styles.subtitle}>
            Watch your relationship bloom
          </Text>
        </View>

        <Card variant="elevated" style={styles.plantCard}>
          <GrowingPlant
            streakData={streakData}
            gardenData={gardenData}
          />
        </Card>

        <Card variant="elevated" style={styles.streakCard}>
          <View style={styles.streakContent}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <View style={styles.streakInfo}>
              <Text style={styles.streakNumber}>{streakData.currentStreak}</Text>
              <Text style={styles.streakLabel}>Day Streak</Text>
            </View>
            <View style={styles.streakInfo}>
              <Text style={styles.streakNumber}>{streakData.longestStreak}</Text>
              <Text style={styles.streakLabel}>Best Streak</Text>
            </View>
          </View>
        </Card>

        <Card variant="elevated" style={styles.progressCard}>
          <Text style={styles.cardTitle}>Progress</Text>
          <View style={styles.levelInfo}>
            <Text style={styles.levelText}>Level {gardenData.level}</Text>
            <Text style={styles.expText}>
              {gardenData.experience} XP
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(gardenData.experience % 100)}%` },
              ]}
            />
          </View>
        </Card>

        <Card variant="elevated" style={styles.flowersCard}>
          <View style={styles.gardenHeader}>
            <Text style={styles.cardTitle}>Your Garden</Text>
          </View>
          {gardenData.flowers.length === 0 ? (
            <View style={styles.emptyState}>
              <GardenView gardenData={gardenData} />
              <View style={styles.emptyTextOverlay}>
                <Text style={styles.emptyText}>
                  Complete activities together to plant flowers!
                </Text>
              </View>
            </View>
          ) : (
            <GardenView gardenData={gardenData} />
          )}
        </Card>

        <Card variant="elevated" style={styles.milestonesCard}>
          <Text style={styles.cardTitle}>Milestones</Text>
          <View style={styles.milestone}>
            <Text style={styles.milestoneEmoji}>🎉</Text>
            <View style={styles.milestoneInfo}>
              <Text style={styles.milestoneTitle}>First Bloom</Text>
              <Text style={styles.milestoneDescription}>
                Plant your first flower together
              </Text>
            </View>
          </View>
        </Card>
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
  plantCard: {
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  streakCard: {
    marginBottom: Spacing.md,
  },
  streakContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: Spacing.sm,
  },
  streakEmoji: {
    fontSize: 40,
  },
  streakInfo: {
    alignItems: 'center',
  },
  streakNumber: {
    ...Typography.h1,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  streakLabel: {
    ...Typography.caption,
    color: Colors.textLight,
  },
  progressCard: {
    marginBottom: Spacing.md,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  levelText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text,
  },
  expText: {
    ...Typography.bodySmall,
    color: Colors.textLight,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  flowersCard: {
    marginBottom: Spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  gardenHeader: {
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  emptyState: {
    position: 'relative',
    minHeight: 300,
  },
  emptyTextOverlay: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.text,
    textAlign: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: 8,
    opacity: 0.95,
  },
  milestonesCard: {
    marginBottom: Spacing.md,
  },
  milestone: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  milestoneEmoji: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  milestoneInfo: {
    flex: 1,
  },
  milestoneTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  milestoneDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
  },
});

