import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  PanResponder,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

const DRAW_PROMPTS = [
  "Draw something that makes you happy",
  "Sketch your ideal date",
  "Draw a memory you share together",
  "Create something that represents your relationship",
  "Draw your favorite place",
  "Sketch something you're grateful for",
  "Draw a dream you have together",
  "Create something beautiful",
  "Draw something that makes you smile",
  "Sketch your perfect day together",
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CANVAS_SIZE = SCREEN_WIDTH - (Spacing.lg * 2) - (Spacing.md * 2);

export default function DrawGameScreen() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [paths, setPaths] = useState<Array<{ path: string; color: string; strokeWidth: number; type: 'draw' | 'shape'; shape?: string }>>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [currentColor, setCurrentColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [selectedTool, setSelectedTool] = useState<'draw' | 'heart' | 'star' | 'circle' | 'square'>('draw');

  const colors = ['#000000', '#FF0000', '#FF1493', '#0000FF', '#00FF00', '#FFFF00', '#FF00FF', '#FFA500', '#FF69B4', '#87CEEB'];
  const strokeWidths = [3, 5, 8, 12, 16];

  useEffect(() => {
    // Get today's prompt
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const promptIndex = dayOfYear % DRAW_PROMPTS.length;
    setPrompt(DRAW_PROMPTS[promptIndex]);
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => selectedTool === 'draw',
      onMoveShouldSetPanResponder: () => selectedTool === 'draw',
      onPanResponderGrant: (evt) => {
        if (selectedTool === 'draw') {
          const { locationX, locationY } = evt.nativeEvent;
          setCurrentPath(`M ${locationX} ${locationY}`);
        } else {
          // Add shape at touch point
          const { locationX, locationY } = evt.nativeEvent;
          addShape(selectedTool, locationX, locationY);
        }
      },
      onPanResponderMove: (evt) => {
        if (selectedTool === 'draw') {
          const { locationX, locationY } = evt.nativeEvent;
          setCurrentPath((prev) => `${prev} L ${locationX} ${locationY}`);
        }
      },
      onPanResponderRelease: () => {
        if (selectedTool === 'draw' && currentPath) {
          setPaths((prev) => [...prev, { path: currentPath, color: currentColor, strokeWidth, type: 'draw' }]);
          setCurrentPath('');
        }
      },
    })
  ).current;

  const addShape = (shapeType: 'heart' | 'star' | 'circle' | 'square', x: number, y: number) => {
    let shapePath = '';
    const size = 30;
    
    switch (shapeType) {
      case 'heart':
        shapePath = `M ${x} ${y} C ${x} ${y - size/2} ${x - size/2} ${y - size} ${x - size} ${y - size/2} C ${x - size} ${y} ${x} ${y + size/2} ${x} ${y + size/2} C ${x} ${y + size/2} ${x + size} ${y} ${x + size} ${y - size/2} C ${x + size} ${y - size} ${x} ${y - size/2} ${x} ${y} Z`;
        break;
      case 'star':
        const points = 5;
        const outerRadius = size;
        const innerRadius = size / 2;
        let starPath = `M ${x} ${y - outerRadius}`;
        for (let i = 1; i < points * 2; i++) {
          const angle = (i * Math.PI) / points;
          const radius = i % 2 === 0 ? outerRadius : innerRadius;
          const px = x + radius * Math.sin(angle);
          const py = y - radius * Math.cos(angle);
          starPath += ` L ${px} ${py}`;
        }
        starPath += ' Z';
        shapePath = starPath;
        break;
      case 'circle':
        shapePath = `M ${x} ${y} m -${size} 0 a ${size} ${size} 0 1 0 ${size * 2} 0 a ${size} ${size} 0 1 0 -${size * 2} 0`;
        break;
      case 'square':
        shapePath = `M ${x - size} ${y - size} L ${x + size} ${y - size} L ${x + size} ${y + size} L ${x - size} ${y + size} Z`;
        break;
    }
    
    setPaths((prev) => [...prev, { path: shapePath, color: currentColor, strokeWidth, type: 'shape', shape: shapeType }]);
  };

  const handleClear = () => {
    setPaths([]);
    setCurrentPath('');
  };

  const handleUndo = () => {
    setPaths((prev) => prev.slice(0, -1));
    setCurrentPath('');
  };

  const handleSubmit = async () => {
    if (paths.length === 0 && !currentPath) {
      Alert.alert('Please draw something');
      return;
    }

    setSubmitted(true);
    Alert.alert('Drawing shared! 🎨', 'Your partner will see your creation soon!');
  };

  const handleComplete = async () => {
    // Add flower to garden
    const flowerType = getRandomFlowerEmoji();
    await addFlowerToGarden(flowerType);
    
    // Update streak
    await updateStreak();
    
    Alert.alert('Great job! 🌸', 'You earned a flower for your garden!', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Draw Together</Text>
          <Text style={styles.subtitle}>Create something beautiful</Text>
        </View>

        <Card variant="elevated" style={styles.promptCard}>
          <Text style={styles.promptEmoji}>🎨</Text>
          <Text style={styles.promptText}>{prompt}</Text>
        </Card>

        <Card variant="elevated" style={styles.canvasCard}>
          <View style={styles.toolSelector}>
            <Text style={styles.toolLabel}>Tools:</Text>
            <View style={styles.toolButtons}>
              <TouchableOpacity
                style={[styles.toolButton, selectedTool === 'draw' && styles.toolButtonSelected]}
                onPress={() => setSelectedTool('draw')}
              >
                <Text style={styles.toolEmoji}>✏️</Text>
                <Text style={styles.toolText}>Draw</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toolButton, selectedTool === 'heart' && styles.toolButtonSelected]}
                onPress={() => setSelectedTool('heart')}
              >
                <Text style={styles.toolEmoji}>❤️</Text>
                <Text style={styles.toolText}>Heart</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toolButton, selectedTool === 'star' && styles.toolButtonSelected]}
                onPress={() => setSelectedTool('star')}
              >
                <Text style={styles.toolEmoji}>⭐</Text>
                <Text style={styles.toolText}>Star</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toolButton, selectedTool === 'circle' && styles.toolButtonSelected]}
                onPress={() => setSelectedTool('circle')}
              >
                <Text style={styles.toolEmoji}>⭕</Text>
                <Text style={styles.toolText}>Circle</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toolButton, selectedTool === 'square' && styles.toolButtonSelected]}
                onPress={() => setSelectedTool('square')}
              >
                <Text style={styles.toolEmoji}>⬜</Text>
                <Text style={styles.toolText}>Square</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.colorPicker}>
            <Text style={styles.pickerLabel}>Colors:</Text>
            <View style={styles.colorRow}>
              {colors.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color },
                    currentColor === color && styles.colorButtonSelected,
                  ]}
                  onPress={() => setCurrentColor(color)}
                />
              ))}
            </View>
          </View>

          <View style={styles.strokeWidthPicker}>
            <Text style={styles.pickerLabel}>Size:</Text>
            <View style={styles.strokeWidthRow}>
              {strokeWidths.map((width) => (
                <TouchableOpacity
                  key={width}
                  style={[
                    styles.strokeWidthButton,
                    strokeWidth === width && styles.strokeWidthButtonSelected,
                  ]}
                  onPress={() => setStrokeWidth(width)}
                >
                  <View style={[styles.strokeWidthIndicator, { width: width, height: width, borderRadius: width / 2, backgroundColor: currentColor }]} />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.canvasContainer} {...panResponder.panHandlers}>
            <Svg width={CANVAS_SIZE} height={CANVAS_SIZE} style={styles.canvas}>
              {paths.map((p, i) => (
                <Path
                  key={i}
                  d={p.path}
                  stroke={p.color}
                  strokeWidth={p.strokeWidth}
                  fill={p.type === 'shape' ? p.color : 'none'}
                  fillOpacity={p.type === 'shape' ? 0.3 : 0}
                />
              ))}
              {currentPath && (
                <Path d={currentPath} stroke={currentColor} strokeWidth={strokeWidth} fill="none" />
              )}
            </Svg>
          </View>
          <View style={styles.canvasControls}>
            <TouchableOpacity style={styles.controlButton} onPress={handleUndo} disabled={paths.length === 0}>
              <Text style={[styles.controlButtonText, paths.length === 0 && styles.controlButtonDisabled]}>↶ Undo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlButton} onPress={handleClear}>
              <Text style={styles.controlButtonText}>🗑️ Clear All</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {!submitted && (
          <Button
            title="Share Drawing"
            onPress={handleSubmit}
            variant="primary"
            style={styles.submitButton}
          />
        )}

        {submitted && (
          <Card variant="elevated" style={styles.completeCard}>
            <Text style={styles.completeText}>✨ Drawing shared with your partner!</Text>
            <Button
              title="Complete Activity"
              onPress={handleComplete}
              variant="primary"
              style={styles.completeButton}
            />
          </Card>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: Spacing.sm,
  },
  backButtonText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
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
  promptCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  promptEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  promptText: {
    ...Typography.h3,
    color: Colors.text,
    textAlign: 'center',
  },
  canvasCard: {
    marginBottom: Spacing.lg,
  },
  toolSelector: {
    marginBottom: Spacing.md,
  },
  toolLabel: {
    ...Typography.bodySmall,
    color: Colors.text,
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  toolButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  toolButton: {
    flex: 1,
    minWidth: '18%',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  toolButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '20',
  },
  toolEmoji: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  toolText: {
    ...Typography.caption,
    color: Colors.text,
    fontSize: 10,
  },
  colorPicker: {
    marginBottom: Spacing.md,
  },
  pickerLabel: {
    ...Typography.bodySmall,
    color: Colors.text,
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  colorButtonSelected: {
    borderWidth: 3,
    borderColor: Colors.primary,
    transform: [{ scale: 1.1 }],
  },
  strokeWidthPicker: {
    marginBottom: Spacing.md,
  },
  strokeWidthRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'center',
  },
  strokeWidthButton: {
    padding: Spacing.xs,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  strokeWidthButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '20',
  },
  strokeWidthIndicator: {
    backgroundColor: Colors.text,
  },
  canvasContainer: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  canvas: {
    width: '100%',
    height: '100%',
  },
  canvasControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: Spacing.sm,
  },
  controlButton: {
    padding: Spacing.sm,
    borderRadius: 8,
    backgroundColor: Colors.backgroundLight,
    minWidth: 100,
    alignItems: 'center',
  },
  controlButtonText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  controlButtonDisabled: {
    color: Colors.textLight,
    opacity: 0.5,
  },
  submitButton: {
    marginBottom: Spacing.lg,
  },
  completeCard: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  completeText: {
    ...Typography.h3,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  completeButton: {
    marginTop: Spacing.sm,
  },
});

