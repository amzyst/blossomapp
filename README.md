# Blossom 🌸

A cute, garden-themed couples app that helps relationships "blossom" through daily connection, lightweight games, and shared goals.

## Features

### Core Tabs
- **Garden**: Shared relationship garden overview, streaks, flowers planted when answers match, unlockable cosmetics
- **Play**: Activities hub with daily questions, photo prompts, drawings, thumb kiss, mini card games; optional "Hot & Spicy" section
- **Connect**: Pair/link partner, status, long-distance tools, quick prompts

### Key Features
- Onboarding flow for couple type (LDR vs in-person) and preferences
- Daily activity loop with matching answers that grow the garden
- Partner pairing via code-based linking
- Streaks and rewards system
- Long-distance adaptors (time-zone aware features)
- Freemium monetization model

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your device

## Project Structure

```
blossomapp/
├── app/                    # Expo Router app directory
│   ├── (onboarding)/      # Onboarding flow screens
│   ├── (tabs)/            # Main app tabs (Garden, Play, Connect)
│   └── _layout.tsx        # Root layout
├── components/            # Reusable UI components
├── constants/             # Theme, colors, storage keys
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions (storage, etc.)
```

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **Language**: TypeScript
- **Storage**: AsyncStorage
- **UI**: Custom components with garden-themed design

## Development Roadmap

- [ ] Backend integration for partner pairing
- [ ] Activity detail screens
- [ ] Photo/drawing capture functionality
- [ ] Thumb kiss synchronization
- [ ] Card game implementation
- [ ] Premium subscription flow
- [ ] Capybara pet feature
- [ ] Relationship "wrapped" insights

## License

Private project

