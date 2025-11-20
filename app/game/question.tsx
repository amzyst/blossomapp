import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

// Daily questions pool
const DAILY_QUESTIONS = [
  "What's your favorite memory of us?",
  "What makes you feel most loved?",
  "What's something new you'd like to try together?",
  "What's your favorite thing about your partner today?",
  "What's a goal you want to achieve together?",
  "What's something that made you smile today?",
  "What's your ideal date night?",
  "What's a small gesture that means a lot to you?",
  "What's something you're grateful for in our relationship?",
  "What's a place you'd love to visit together?",
];

export default function QuestionGameScreen() {
  const router = useRouter();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [partnerAnswer, setPartnerAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showPartnerAnswer, setShowPartnerAnswer] = useState(false);

  useEffect(() => {
    // Get today's question (based on date for consistency)
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const questionIndex = dayOfYear % DAILY_QUESTIONS.length;
    setQuestion(DAILY_QUESTIONS[questionIndex]);
  }, []);

  const handleSubmit = async () => {
    if (!answer.trim()) {
      Alert.alert('Please enter your answer');
      return;
    }

    setSubmitted(true);
    // In a real app, this would sync with partner
    // For now, simulate partner answer after a delay
    setTimeout(() => {
      setPartnerAnswer("I love spending time with you and making memories together!");
      setShowPartnerAnswer(true);
    }, 1000);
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
          <Text style={styles.title}>Daily Question</Text>
          <Text style={styles.subtitle}>Share your thoughts together</Text>
        </View>

        <Card variant="elevated" style={styles.questionCard}>
          <Text style={styles.questionEmoji}>❓</Text>
          <Text style={styles.questionText}>{question}</Text>
        </Card>

        <Card variant="elevated" style={styles.answerCard}>
          <Text style={styles.sectionTitle}>Your Answer</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Type your answer here..."
            placeholderTextColor={Colors.textLight}
            value={answer}
            onChangeText={setAnswer}
            multiline
            numberOfLines={4}
            editable={!submitted}
          />
          {!submitted && (
            <Button
              title="Submit Answer"
              onPress={handleSubmit}
              variant="primary"
              style={styles.submitButton}
            />
          )}
        </Card>

        {showPartnerAnswer && (
          <Card variant="elevated" style={styles.partnerCard}>
            <Text style={styles.sectionTitle}>Partner's Answer</Text>
            <Text style={styles.partnerAnswerText}>{partnerAnswer}</Text>
            <View style={styles.comparisonContainer}>
              <Text style={styles.comparisonText}>
                💕 You both shared your thoughts! Time to discuss.
              </Text>
            </View>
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
  questionCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  questionEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  questionText: {
    ...Typography.h3,
    color: Colors.text,
    textAlign: 'center',
  },
  answerCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  textInput: {
    ...Typography.body,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: Spacing.md,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: Spacing.md,
  },
  submitButton: {
    marginTop: Spacing.sm,
  },
  partnerCard: {
    marginBottom: Spacing.lg,
  },
  partnerAnswerText: {
    ...Typography.body,
    color: Colors.text,
    backgroundColor: Colors.backgroundLight,
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  comparisonContainer: {
    backgroundColor: Colors.primary + '20',
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  comparisonText: {
    ...Typography.body,
    color: Colors.primary,
    textAlign: 'center',
  },
  completeButton: {
    marginTop: Spacing.sm,
  },
});

