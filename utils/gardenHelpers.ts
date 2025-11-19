import { GardenData, Flower, StreakData } from '@/types';
import { storage } from './storage';
import { StorageKeys } from '@/constants/StorageKeys';

/**
 * Generate a random pastel color
 */
export function getRandomPastelColor(): string {
  // Pastel colors: soft, light colors
  const pastels = [
    '#FFB3BA', // Pastel pink
    '#FFDFBA', // Pastel peach
    '#FFFFBA', // Pastel yellow
    '#BAFFC9', // Pastel green
    '#BAE1FF', // Pastel blue
    '#E0BBE4', // Pastel purple
    '#FFCCCB', // Light pink
    '#B4E4FF', // Sky blue
    '#FFD1DC', // Pink
    '#C7CEEA', // Lavender
    '#F0E68C', // Khaki
    '#FFB6C1', // Light pink
    '#98D8C8', // Mint
    '#F7DC6F', // Light yellow
    '#DDA0DD', // Plum
  ];
  return pastels[Math.floor(Math.random() * pastels.length)];
}

/**
 * Add a flower to the garden
 */
export async function addFlowerToGarden(flowerType?: string, color?: string): Promise<GardenData> {
  const garden = await storage.get<GardenData>(StorageKeys.GARDEN_DATA) || {
    flowers: [],
    decorations: [],
    level: 1,
    experience: 0,
  };

  const newFlower: Flower = {
    id: Date.now().toString(),
    type: flowerType || '🌸', // Default flower type
    plantedDate: new Date().toISOString(),
    position: {
      x: Math.random() * 100,
      y: Math.random() * 100,
    },
    color: color || getRandomPastelColor(), // Random pastel color
  };

  const updatedGarden: GardenData = {
    ...garden,
    flowers: [...garden.flowers, newFlower],
    experience: garden.experience + 10, // Add XP for planting a flower
  };

  // Level up if enough XP
  const newLevel = Math.floor(updatedGarden.experience / 100) + 1;
  if (newLevel > updatedGarden.level) {
    updatedGarden.level = newLevel;
  }

  await storage.set(StorageKeys.GARDEN_DATA, updatedGarden);
  return updatedGarden;
}

/**
 * Check if plant is mature and add flower if transitioning to mature stage
 */
export async function checkAndAddMatureFlower(
  previousStage: string,
  currentStage: string,
  gardenData: GardenData
): Promise<GardenData | null> {
  // If plant just reached mature stage, add a flower
  if (previousStage !== 'mature' && currentStage === 'mature') {
    return await addFlowerToGarden('🌸', getRandomPastelColor());
  }
  return null;
}

/**
 * Update streak data
 */
export async function updateStreak(): Promise<StreakData> {
  const streak = await storage.get<StreakData>(StorageKeys.STREAK_DATA) || {
    currentStreak: 0,
    longestStreak: 0,
    lastActivityDate: '',
  };

  const today = new Date().toISOString().split('T')[0];
  const lastDate = streak.lastActivityDate ? streak.lastActivityDate.split('T')[0] : '';

  let newStreak = { ...streak };

  if (lastDate === today) {
    // Already updated today
    return newStreak;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (lastDate === yesterdayStr || streak.currentStreak === 0) {
    // Continue streak
    newStreak.currentStreak = streak.currentStreak + 1;
  } else if (lastDate !== today) {
    // Streak broken
    newStreak.currentStreak = 1;
  }

  if (newStreak.currentStreak > streak.longestStreak) {
    newStreak.longestStreak = newStreak.currentStreak;
  }

  newStreak.lastActivityDate = new Date().toISOString();
  await storage.set(StorageKeys.STREAK_DATA, newStreak);
  return newStreak;
}

/**
 * Get random flower emoji
 */
export function getRandomFlowerEmoji(): string {
  const flowers = ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🌿', '🍀'];
  return flowers[Math.floor(Math.random() * flowers.length)];
}

