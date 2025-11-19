import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Theme';

interface GrassBackgroundProps {
  children?: React.ReactNode;
  height?: number;
}

export const GrassBackground: React.FC<GrassBackgroundProps> = ({
  children,
  height = 200,
}) => {
  return (
    <View style={[styles.container, { height }]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#7CB342', // Solid green background
  },
});

