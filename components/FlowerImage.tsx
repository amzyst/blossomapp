import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

interface FlowerImageProps {
  type: string;
  size?: number;
  x?: number;
  y?: number;
  color?: string; // Pastel color for the flower
}

export const FlowerImage: React.FC<FlowerImageProps> = ({
  type,
  size = 80,
  x = 0,
  y = 0,
  color = '#FFB3BA', // Default pastel pink
}) => {
  // All flowers use the same design but with different pastel colors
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
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <G transform="translate(50, 50)">
          {/* Simple 5-petal flower design with pastel color */}
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <G key={i} transform={`rotate(${angle} 0 0)`}>
                <Path
                  d="M 0,-30 Q -6,-36 -12,-30 Q -15,-20 -9,-14 Q -3,-10 0,-16 Q 0,-30 0,-30 Z"
                  fill={color}
                  opacity={0.9}
                />
              </G>
            );
          })}
          {/* Center circle */}
          <Circle cx="0" cy="0" r="8" fill={color} opacity={0.7} />
          <Circle cx="0" cy="0" r="5" fill="#FFFFFF" opacity={0.8} />
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

