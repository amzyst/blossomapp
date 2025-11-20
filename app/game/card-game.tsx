import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

const CARD_PAIRS = [
  { id: 1, emoji: '❤️', matched: false },
  { id: 2, emoji: '💕', matched: false },
  { id: 3, emoji: '🌸', matched: false },
  { id: 4, emoji: '🌺', matched: false },
  { id: 5, emoji: '🌻', matched: false },
  { id: 6, emoji: '🌷', matched: false },
];

export default function CardGameScreen() {
  const router = useRouter();
  const [cards, setCards] = useState<Array<{ id: number; emoji: string; matched: boolean; flipped: boolean }>>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // Create pairs of cards
    const cardPairs = [...CARD_PAIRS, ...CARD_PAIRS].map((card, index) => ({
      ...card,
      id: index,
      flipped: false,
    }));
    
    // Shuffle cards
    const shuffled = cardPairs.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedCards([]);
    setMatches(0);
    setGameComplete(false);
  };

  const handleCardPress = (index: number) => {
    if (cards[index].flipped || cards[index].matched || flippedCards.length >= 2) {
      return;
    }

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      // Check for match
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        // Match!
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[first].matched = true;
          matchedCards[second].matched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          setMatches(matches + 1);

          if (matches + 1 === CARD_PAIRS.length) {
            setGameComplete(true);
          }
        }, 500);
      } else {
        // No match, flip back
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[first].flipped = false;
          resetCards[second].flipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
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
          <Text style={styles.title}>Memory Game</Text>
          <Text style={styles.subtitle}>Match the pairs together</Text>
        </View>

        <Card variant="elevated" style={styles.statsCard}>
          <Text style={styles.statsText}>Matches: {matches} / {CARD_PAIRS.length}</Text>
        </Card>

        <View style={styles.grid}>
          {cards.map((card, index) => (
            <TouchableOpacity
              key={card.id}
              style={[
                styles.card,
                card.flipped && styles.cardFlipped,
                card.matched && styles.cardMatched,
              ]}
              onPress={() => handleCardPress(index)}
              disabled={card.matched}
            >
              <Text style={styles.cardEmoji}>
                {card.flipped || card.matched ? card.emoji : '🃏'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {gameComplete && (
          <Card variant="elevated" style={styles.completeCard}>
            <Text style={styles.completeEmoji}>🎉</Text>
            <Text style={styles.completeText}>You matched all pairs!</Text>
            <Button
              title="Complete Activity"
              onPress={handleComplete}
              variant="primary"
              style={styles.completeButton}
            />
          </Card>
        )}

        <TouchableOpacity style={styles.resetButton} onPress={initializeGame}>
          <Text style={styles.resetButtonText}>🔄 Reset Game</Text>
        </TouchableOpacity>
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
  statsCard: {
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statsText: {
    ...Typography.h3,
    color: Colors.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  card: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardFlipped: {
    backgroundColor: Colors.white,
  },
  cardMatched: {
    backgroundColor: Colors.success + '40',
    opacity: 0.6,
  },
  cardEmoji: {
    fontSize: 40,
  },
  completeCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  completeEmoji: {
    fontSize: 64,
    marginBottom: Spacing.md,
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
  resetButton: {
    padding: Spacing.md,
    alignItems: 'center',
  },
  resetButtonText: {
    ...Typography.body,
    color: Colors.primary,
  },
});

