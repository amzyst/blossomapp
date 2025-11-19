import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';
import { Colors, Typography } from '@/constants/Theme';

export default function Index() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const onboardingComplete = await storage.get<boolean>(
        StorageKeys.ONBOARDING_COMPLETE
      );
      
      if (onboardingComplete) {
        router.replace('/(tabs)/garden');
      } else {
        router.replace('/(onboarding)/welcome');
      }
    } catch (error) {
      console.error('Error checking onboarding:', error);
      router.replace('/(onboarding)/welcome');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading Blossom...</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.backgroundLight,
  },
  loadingText: {
    ...Typography.body,
    color: Colors.textLight,
    marginTop: 16,
  },
});

