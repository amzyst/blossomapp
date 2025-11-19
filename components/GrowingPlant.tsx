import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@/constants/Theme';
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
        
        {stage !== 'mature' && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(progressToNext, 100)}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {Math.round(progressToNext)}% to next stage
            </Text>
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
  progressContainer: {
    width: '100%',
    paddingHorizontal: Spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textLight,
    textAlign: 'center',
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

