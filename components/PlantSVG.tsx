import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PlantStage } from './GrowingPlant';

interface PlantSVGProps {
  stage: PlantStage;
  size?: number;
  color?: string;
}

export const PlantSVG: React.FC<PlantSVGProps> = ({
  stage,
  size = 120,
  color = '#4CAF50',
}) => {
  // Map stages to emojis
  const stageEmojis: Record<PlantStage, string> = {
    seed: '🌱',
    sprout: '🌿',
    small: '🌱',
    growing: '🌳',
    blooming: '🌸',
    mature: '🌺',
  };

  const emoji = stageEmojis[stage] || '🌱';

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Text style={[styles.emoji, { fontSize: size * 0.8 }]}>{emoji}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    textAlign: 'center',
  },
});

