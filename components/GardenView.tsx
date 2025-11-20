import React from 'react';
import { View, StyleSheet, LayoutChangeEvent } from 'react-native';
import { GrassBackground } from './GrassBackground';
import { FlowerImage } from './FlowerImage';
import { GardenData } from '@/types';
import { Colors, Spacing } from '@/constants/Theme';

interface GardenViewProps {
  gardenData: GardenData;
}

const GARDEN_HEIGHT = 300;

export const GardenView: React.FC<GardenViewProps> = ({ gardenData }) => {
  const [containerWidth, setContainerWidth] = React.useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  // Calculate positions for flowers in the garden - centered and evenly spaced
  const getFlowerPosition = (index: number, total: number, width: number) => {
    if (total === 0 || width === 0) return { x: 0, y: 0 };
    
    // Arrange flowers in a grid-like pattern, centered
    const cols = Math.ceil(Math.sqrt(total));
    const rows = Math.ceil(total / cols);
    const col = index % cols;
    const row = Math.floor(index / cols);
    
    const flowerSize = 50; // Base flower size
    const containerHeight = GARDEN_HEIGHT;
    
    // Calculate spacing between flowers
    const spacingX = cols > 1 ? (width - (cols * flowerSize)) / (cols - 1) : 0;
    const spacingY = rows > 1 ? (containerHeight - (rows * flowerSize)) / (rows - 1) : 0;
    
    // Calculate total grid dimensions
    const totalGridWidth = (cols * flowerSize) + (spacingX * (cols - 1));
    const totalGridHeight = (rows * flowerSize) + (spacingY * (rows - 1));
    
    // Center the grid - start position is the center minus half the grid size
    const startX = (width - totalGridWidth) / 2 + flowerSize / 2;
    const startY = (containerHeight - totalGridHeight) / 2 + flowerSize / 2;
    
    // Calculate position for this specific flower
    const x = startX + col * (flowerSize + spacingX);
    const y = startY + row * (flowerSize + spacingY);
    
    return { x, y };
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      <GrassBackground height={GARDEN_HEIGHT}>
        <View style={styles.flowersContainer}>
          {gardenData.flowers.map((flower, index) => {
            const position = getFlowerPosition(index, gardenData.flowers.length, containerWidth);
            return (
              <FlowerImage
                key={flower.id}
                type={flower.type}
                size={50} // Consistent size for all flowers
                x={position.x}
                y={position.y}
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

