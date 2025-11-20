import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { StreakData, GardenData } from '@/types';
import { PlantSVG } from './PlantSVG';

interface GrowingPlantProps {
  streakData: StreakData;
  gardenData: GardenData;
}

export type PlantStage = 
  | 'seed'
  | 'sprout'
  | 'small'
  | 'growing'
  | 'blooming'
  | 'mature';

interface PlantStageConfig {
  emoji: string;
  name: string;
  description: string;
  size: number;
}

const PLANT_STAGES: Record<PlantStage, PlantStageConfig> = {
  seed: {
    emoji: '🌱',
    name: 'Seed',
    description: 'Just getting started!',
    size: 60,
  },
  sprout: {
    emoji: '🌿',
    name: 'Sprout',
    description: 'Growing strong!',
    size: 80,
  },
  small: {
    emoji: '🌳',
    name: 'Small Flower',
    description: 'Making progress!',
    size: 100,
  },
  growing: {
    emoji: '🌲',
    name: 'Growing Flower',
    description: 'Thriving together!',
    size: 120,
  },
  blooming: {
    emoji: '🌸',
    name: 'Blooming',
    description: 'Beautiful growth!',
    size: 140,
  },
  mature: {
    emoji: '🌺',
    name: 'Mature Garden',
    description: 'Fully blossomed!',
    size: 160,
  },
};

export function getPlantStage(
  streakData: StreakData,
  gardenData: GardenData
): PlantStage {
  const flowerCount = gardenData.flowers.length;
  const currentStreak = streakData.currentStreak;
  const level = gardenData.level;
  const totalXP = gardenData.experience;

  // Calculate a growth score
  const growthScore = 
    flowerCount * 2 + 
    currentStreak * 1.5 + 
    level * 3 + 
    Math.floor(totalXP / 10);

  if (growthScore >= 100) return 'mature';
  if (growthScore >= 60) return 'blooming';
  if (growthScore >= 35) return 'growing';
  if (growthScore >= 15) return 'small';
  if (growthScore >= 3) return 'sprout';
  return 'seed';
}

export const GrowingPlant: React.FC<GrowingPlantProps> = ({
  streakData,
  gardenData,
}) => {
  const stage = getPlantStage(streakData, gardenData);
  const stageConfig = PLANT_STAGES[stage];

  // Calculate progress to next stage
  const currentScore = 
    gardenData.flowers.length * 2 + 
    streakData.currentStreak * 1.5 + 
    gardenData.level * 3 + 
    Math.floor(gardenData.experience / 10);

  let nextStageThreshold = 0;
  let progressToNext = 0;

  if (stage === 'seed') {
    nextStageThreshold = 3;
    progressToNext = (currentScore / nextStageThreshold) * 100;
  } else if (stage === 'sprout') {
    nextStageThreshold = 15;
    progressToNext = ((currentScore - 3) / (nextStageThreshold - 3)) * 100;
  } else if (stage === 'small') {
    nextStageThreshold = 35;
    progressToNext = ((currentScore - 15) / (nextStageThreshold - 15)) * 100;
  } else if (stage === 'growing') {
    nextStageThreshold = 60;
    progressToNext = ((currentScore - 35) / (nextStageThreshold - 35)) * 100;
  } else if (stage === 'blooming') {
    nextStageThreshold = 100;
    progressToNext = ((currentScore - 60) / (nextStageThreshold - 60)) * 100;
  } else {
    progressToNext = 100; // Mature stage
  }

  // Calculate overall growth progress (0-100%)
  const getOverallProgress = () => {
    if (stage === 'mature') return 100;
    if (stage === 'seed') return (currentScore / 3) * 16.67;
    if (stage === 'sprout') return 16.67 + ((currentScore - 3) / (15 - 3)) * 16.67;
    if (stage === 'small') return 33.34 + ((currentScore - 15) / (35 - 15)) * 16.67;
    if (stage === 'growing') return 50 + ((currentScore - 35) / (60 - 35)) * 16.67;
    if (stage === 'blooming') return 66.67 + ((currentScore - 60) / (100 - 60)) * 33.33;
    return 0;
  };

  const overallProgress = getOverallProgress();

  return (
    <View style={styles.container}>
      <View style={styles.plantContainer}>
        <View style={[styles.plantSVGContainer, { height: stageConfig.size + 40 }]}>
          <PlantSVG stage={stage} size={stageConfig.size} />
        </View>
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.stageName}>{stageConfig.name}</Text>
        <Text style={styles.stageDescription}>{stageConfig.description}</Text>
        
        {/* Overall Growth Progress Bar */}
        <View style={styles.overallProgressContainer}>
          <View style={styles.progressBarHeader}>
            <Text style={styles.progressLabel}>Growth Progress</Text>
            <View style={styles.progressPercentageContainer}>
              <Text style={styles.progressPercentage}>{Math.round(overallProgress)}%</Text>
            </View>
          </View>
          <View style={styles.progressBarWrapper}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(overallProgress, 100)}%` },
                ]}
              />
            </View>
            <View style={styles.stageMarkers}>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 0 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌱</Text>
                </View>
                <Text style={styles.markerLabel}>Seed</Text>
              </View>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 16.67 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌿</Text>
                </View>
                <Text style={styles.markerLabel}>Sprout</Text>
              </View>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 33.34 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌱</Text>
                </View>
                <Text style={styles.markerLabel}>Small</Text>
              </View>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 50 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌳</Text>
                </View>
                <Text style={styles.markerLabel}>Growing</Text>
              </View>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 66.67 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌸</Text>
                </View>
                <Text style={styles.markerLabel}>Bloom</Text>
              </View>
              <View style={styles.markerContainer}>
                <View style={[styles.marker, overallProgress >= 100 && styles.markerActive]}>
                  <Text style={styles.markerText}>🌺</Text>
                </View>
                <Text style={styles.markerLabel}>Mature</Text>
              </View>
            </View>
          </View>
        </View>

        {stage !== 'mature' && (
          <View style={styles.nextStageContainer}>
            <Text style={styles.nextStageText}>
              {Math.round(progressToNext)}% to {getNextStageName(stage)}
            </Text>
            <View style={styles.nextStageProgressBar}>
              <View
                style={[
                  styles.nextStageProgressFill,
                  { width: `${Math.min(progressToNext, 100)}%` },
                ]}
              />
            </View>
          </View>
        )}
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{gardenData.flowers.length}</Text>
            <Text style={styles.statLabel}>Flowers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{streakData.currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{gardenData.level}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const getNextStageName = (currentStage: PlantStage): string => {
  const stageNames: Record<PlantStage, string> = {
    seed: 'Sprout',
    sprout: 'Small Flower',
    small: 'Growing Flower',
    growing: 'Blooming',
    blooming: 'Mature Garden',
    mature: 'Complete',
  };
  return stageNames[currentStage] || 'Next Stage';
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  plantContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    minHeight: 180,
    width: '100%',
  },
  plantSVGContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  infoContainer: {
    alignItems: 'center',
    width: '100%',
  },
  stageName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  stageDescription: {
    fontSize: 16,
    color: Colors.textLight,
    marginBottom: Spacing.md,
  },
  overallProgressContainer: {
    width: '100%',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.backgroundLight,
    borderRadius: 12,
    padding: Spacing.md,
  },
  progressBarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  progressLabel: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: '600',
  },
  progressPercentageContainer: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
  },
  progressPercentage: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 16,
  },
  progressBarWrapper: {
    position: 'relative',
  },
  progressBar: {
    height: 16,
    backgroundColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 8,
  },
  stageMarkers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
    marginTop: Spacing.xs,
  },
  markerContainer: {
    alignItems: 'center',
    flex: 1,
  },
  marker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.4,
    marginBottom: Spacing.xs,
  },
  markerActive: {
    backgroundColor: Colors.primary + '30',
    opacity: 1,
    transform: [{ scale: 1.15 }],
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  markerText: {
    fontSize: 18,
  },
  markerLabel: {
    ...Typography.caption,
    color: Colors.textLight,
    fontSize: 10,
    textAlign: 'center',
  },
  nextStageContainer: {
    width: '100%',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  nextStageText: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  nextStageProgressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  nextStageProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary + '80',
    borderRadius: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textLight,
  },
});

