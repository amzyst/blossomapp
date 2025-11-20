import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface FlowerImageProps {
  type: string;
  size?: number;
  x?: number;
  y?: number;
  color?: string; // Not used anymore, kept for compatibility
}

export const FlowerImage: React.FC<FlowerImageProps> = ({
  type,
  size = 80,
  x = 0,
  y = 0,
}) => {
  // Just display the emoji directly, no background
  return (
    <View
      style={[
        styles.container,
        {
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
        },
      ]}
    >
      <Text style={[styles.emoji, { fontSize: size * 0.8 }]}>{type}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    textAlign: 'center',
    lineHeight: 0, // Better centering for emojis
  },
});

