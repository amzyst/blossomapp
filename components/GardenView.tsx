import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { GrassBackground } from './GrassBackground';
import { FlowerImage } from './FlowerImage';
import { GardenData } from '@/types';
import { Colors, Spacing } from '@/constants/Theme';

interface GardenViewProps {
  gardenData: GardenData;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GARDEN_HEIGHT = 300;

export const GardenView: React.FC<GardenViewProps> = ({ gardenData }) => {
  // Calculate positions for flowers in the garden - centered and evenly spaced
  const getFlowerPosition = (index: number, total: number) => {
    if (total === 0) return { x: 0, y: 0 };
    
    // Arrange flowers in a grid-like pattern, centered
    const cols = Math.ceil(Math.sqrt(total));
    const col = index % cols;
    const row = Math.floor(index / cols);
    
    const flowerSize = 80; // Base flower size
    const padding = 20;
    const availableWidth = SCREEN_WIDTH - (padding * 2);
    const availableHeight = GARDEN_HEIGHT - (padding * 2);
    
    const spacingX = availableWidth / (cols + 1);
    const spacingY = availableHeight / (Math.ceil(total / cols) + 1);
    
    // Center the grid
    const x = padding + spacingX * (col + 1);
    const y = padding + spacingY * (row + 1);
    
    return { x, y };
  };

  return (
    <View style={styles.container}>
      <GrassBackground height={GARDEN_HEIGHT}>
        <View style={styles.flowersContainer}>
          {gardenData.flowers.map((flower, index) => {
            const position = getFlowerPosition(index, gardenData.flowers.length);
            return (
              <FlowerImage
                key={flower.id}
                type={flower.type}
                size={80 + (index % 3) * 15} // Larger flowers, 80-110px
                x={position.x}
                y={position.y}
                color={flower.color} // Use the pastel color stored with the flower
              />
            );
          })}
        </View>
        {gardenData.flowers.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyTextContainer}>
              {/* Empty state handled by parent */}
            </View>
          </View>
        )}
      </GrassBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.backgroundLight,
  },
  flowersContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTextContainer: {
    padding: Spacing.lg,
  },
});

