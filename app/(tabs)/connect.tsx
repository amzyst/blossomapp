import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { storage } from '@/utils/storage';
import { StorageKeys } from '@/constants/StorageKeys';
import { UserProfile } from '@/types';

export default function ConnectScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [partnerCodeInput, setPartnerCodeInput] = useState('');
  const [isPaired, setIsPaired] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const userProfile = await storage.get<UserProfile>(StorageKeys.USER_PROFILE);
    if (userProfile) {
      setProfile(userProfile);
      setIsPaired(!!userProfile.partnerId);
    } else {
      // Generate a partner code if none exists
      const code = generatePartnerCode();
      const newProfile: UserProfile = {
        id: Date.now().toString(),
        name: 'You',
        coupleType: 'in-person',
        partnerCode: code,
        preferences: {
          spicyContentEnabled: false,
        },
      };
      await storage.set(StorageKeys.USER_PROFILE, newProfile);
      setProfile(newProfile);
    }
  };

  const generatePartnerCode = (): string => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handlePair = async () => {
    // In a real app, this would connect to a backend
    console.log('Pairing with code:', partnerCodeInput);
    // For now, just mark as paired
    if (profile) {
      const updatedProfile = {
        ...profile,
        partnerId: 'partner-' + Date.now(),
      };
      await storage.set(StorageKeys.USER_PROFILE, updatedProfile);
      setProfile(updatedProfile);
      setIsPaired(true);
      setPartnerCodeInput('');
    }
  };

  const handleUnpair = async () => {
    if (profile) {
      const updatedProfile = {
        ...profile,
        partnerId: undefined,
      };
      await storage.set(StorageKeys.USER_PROFILE, updatedProfile);
      setProfile(updatedProfile);
      setIsPaired(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Connect</Text>
          <Text style={styles.subtitle}>
            Link with your partner
          </Text>
        </View>

        {!isPaired ? (
          <Card variant="elevated" style={styles.pairingCard}>
            <Text style={styles.cardTitle}>Pair with Partner</Text>
            <Text style={styles.cardDescription}>
              Share your code with your partner, or enter theirs to connect
            </Text>

            <View style={styles.codeSection}>
              <Text style={styles.codeLabel}>Your Code</Text>
              <View style={styles.codeDisplay}>
                <Text style={styles.codeText}>
                  {profile?.partnerCode || 'Loading...'}
                </Text>
              </View>
            </View>

            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Enter Partner's Code</Text>
              <TextInput
                style={styles.input}
                value={partnerCodeInput}
                onChangeText={setPartnerCodeInput}
                placeholder="ABC123"
                placeholderTextColor={Colors.textLight}
                autoCapitalize="characters"
                maxLength={6}
              />
            </View>

            <Button
              title="Pair"
              onPress={handlePair}
              disabled={partnerCodeInput.length !== 6}
              style={styles.pairButton}
            />
          </Card>
        ) : (
          <Card variant="elevated" style={styles.pairedCard}>
            <Text style={styles.pairedEmoji}>💑</Text>
            <Text style={styles.pairedTitle}>You're Connected!</Text>
            <Text style={styles.pairedDescription}>
              You and your partner are linked. Start growing your garden
              together!
            </Text>
            <Button
              title="Unpair"
              onPress={handleUnpair}
              variant="outline"
              style={styles.unpairButton}
            />
          </Card>
        )}

        <Card variant="elevated" style={styles.statusCard}>
          <Text style={styles.cardTitle}>Status</Text>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Connection:</Text>
            <Text style={styles.statusValue}>
              {isPaired ? 'Connected' : 'Not Connected'}
            </Text>
          </View>
          {profile && (
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Type:</Text>
              <Text style={styles.statusValue}>
                {profile.coupleType === 'long-distance'
                  ? 'Long Distance'
                  : 'In-Person'}
              </Text>
            </View>
          )}
        </Card>

        {profile?.coupleType === 'long-distance' && (
          <Card variant="elevated" style={styles.ldrCard}>
            <Text style={styles.cardTitle}>Long Distance Tools</Text>
            <Text style={styles.ldrDescription}>
              Time-zone aware features and sync activities coming soon!
            </Text>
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
  pairingCard: {
    marginBottom: Spacing.md,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  cardDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    marginBottom: Spacing.lg,
  },
  codeSection: {
    marginBottom: Spacing.lg,
  },
  codeLabel: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    marginBottom: Spacing.sm,
  },
  codeDisplay: {
    backgroundColor: Colors.primaryLight,
    padding: Spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
  },
  codeText: {
    ...Typography.h2,
    color: Colors.primary,
    letterSpacing: 4,
    fontFamily: 'monospace',
  },
  inputSection: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    ...Typography.bodySmall,
    color: Colors.textLight,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: Spacing.md,
    ...Typography.body,
    color: Colors.text,
    textAlign: 'center',
    letterSpacing: 4,
    fontFamily: 'monospace',
  },
  pairButton: {
    marginTop: Spacing.sm,
  },
  pairedCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.md,
  },
  pairedEmoji: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  pairedTitle: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  pairedDescription: {
    ...Typography.body,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  unpairButton: {
    marginTop: Spacing.sm,
  },
  statusCard: {
    marginBottom: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  statusLabel: {
    ...Typography.body,
    color: Colors.textLight,
  },
  statusValue: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text,
  },
  ldrCard: {
    marginBottom: Spacing.md,
  },
  ldrDescription: {
    ...Typography.bodySmall,
    color: Colors.textLight,
  },
});

