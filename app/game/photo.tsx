import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { addFlowerToGarden, getRandomFlowerEmoji, updateStreak } from '@/utils/gardenHelpers';

const PHOTO_PROMPTS = [
  "Take a photo of something that makes you happy",
  "Capture a moment that reminds you of your partner",
  "Share a photo of your favorite place",
  "Take a selfie with something that represents you",
  "Capture something beautiful you see today",
  "Share a photo of something that made you smile",
  "Take a photo of your favorite snack or meal",
  "Capture a moment of peace or calm",
  "Share a photo of something you're grateful for",
  "Take a photo that shows your personality",
];

export default function PhotoGameScreen() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Get today's prompt
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const promptIndex = dayOfYear % PHOTO_PROMPTS.length;
    setPrompt(PHOTO_PROMPTS[promptIndex]);
  }, []);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need access to your photos to play this game.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need access to your camera to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!photo) {
      Alert.alert('Please add a photo');
      return;
    }

    setSubmitted(true);
    Alert.alert('Photo shared! 📸', 'Your partner will see your photo soon!');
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
          <Text style={styles.title}>Photo Prompt</Text>
          <Text style={styles.subtitle}>Share a moment together</Text>
        </View>

        <Card variant="elevated" style={styles.promptCard}>
          <Text style={styles.promptEmoji}>📸</Text>
          <Text style={styles.promptText}>{prompt}</Text>
        </Card>

        <Card variant="elevated" style={styles.photoCard}>
          {photo ? (
            <View style={styles.photoContainer}>
              <Image source={{ uri: photo }} style={styles.photo} />
              <TouchableOpacity
                style={styles.changePhotoButton}
                onPress={() => setPhoto(null)}
              >
                <Text style={styles.changePhotoText}>Change Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoPlaceholderText}>No photo selected</Text>
              <View style={styles.photoButtons}>
                <TouchableOpacity style={styles.photoButton} onPress={takePhoto}>
                  <Text style={styles.photoButtonText}>📷 Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
                  <Text style={styles.photoButtonText}>🖼️ Choose from Library</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Card>

        {photo && !submitted && (
          <Button
            title="Share Photo"
            onPress={handleSubmit}
            variant="primary"
            style={styles.submitButton}
          />
        )}

        {submitted && (
          <Card variant="elevated" style={styles.completeCard}>
            <Text style={styles.completeText}>✨ Photo shared with your partner!</Text>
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
  photoCard: {
    marginBottom: Spacing.lg,
  },
  photoContainer: {
    alignItems: 'center',
  },
  photo: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  changePhotoButton: {
    padding: Spacing.sm,
  },
  changePhotoText: {
    ...Typography.body,
    color: Colors.primary,
  },
  photoPlaceholder: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  photoPlaceholderText: {
    ...Typography.body,
    color: Colors.textLight,
    marginBottom: Spacing.lg,
  },
  photoButtons: {
    width: '100%',
    gap: Spacing.md,
  },
  photoButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  photoButtonText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600',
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

