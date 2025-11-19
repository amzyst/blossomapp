export type CoupleType = 'in-person' | 'long-distance';

export interface UserProfile {
  id: string;
  name: string;
  coupleType: CoupleType;
  partnerId?: string;
  partnerCode?: string;
  preferences: {
    spicyContentEnabled: boolean;
    timezone?: string;
  };
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
}

export interface GardenData {
  flowers: Flower[];
  decorations: Decoration[];
  level: number;
  experience: number;
}

export interface Flower {
  id: string;
  type: string;
  plantedDate: string;
  position: { x: number; y: number };
  color?: string; // Pastel color in hex format
}

export interface Decoration {
  id: string;
  type: string;
  position: { x: number; y: number };
}

export interface Activity {
  id: string;
  type: 'question' | 'photo' | 'draw' | 'thumb-kiss' | 'card-game';
  title: string;
  description: string;
  completed: boolean;
  date: string;
  spicy?: boolean;
}

