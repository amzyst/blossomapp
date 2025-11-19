import React from 'react';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { PlantStage } from './GrowingPlant';

interface PlantSVGProps {
  stage: PlantStage;
  size?: number;
  color?: string;
}

export const PlantSVG: React.FC<PlantSVGProps> = ({
  stage,
  size = 120,
  color = '#4CAF50',
}) => {
  const scale = size / 120;

  switch (stage) {
    case 'seed':
      return <SeedSVG size={size} scale={scale} color={color} />;
    case 'sprout':
      return <SproutSVG size={size} scale={scale} color={color} />;
    case 'small':
      return <SmallTreeSVG size={size} scale={scale} color={color} />;
    case 'growing':
      return <GrowingTreeSVG size={size} scale={scale} color={color} />;
    case 'blooming':
      return <BloomingSVG size={size} scale={scale} color={color} />;
    case 'mature':
      return <MatureGardenSVG size={size} scale={scale} color={color} />;
    default:
      return <SeedSVG size={size} scale={scale} color={color} />;
  }
};

// Seed stage - small brown seed
const SeedSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    <Circle cx="60" cy="100" r="8" fill="#8B4513" />
    <Path
      d="M 60 92 Q 55 88 60 85 Q 65 88 60 92"
      fill="#A0522D"
      stroke="#654321"
      strokeWidth="1"
    />
  </Svg>
);

// Sprout stage - small green sprout
const SproutSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    {/* Stem */}
    <Path
      d="M 60 100 L 60 75"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Small leaves */}
    <Path
      d="M 60 85 Q 50 80 55 75 Q 60 80 60 85"
      fill={color}
      opacity="0.8"
    />
    <Path
      d="M 60 85 Q 70 80 65 75 Q 60 80 60 85"
      fill={color}
      opacity="0.8"
    />
  </Svg>
);

// Small flower stage - single small flower
const SmallTreeSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    {/* Stem */}
    <Path
      d="M 60 100 L 60 70"
      stroke="#228B22"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Small flower */}
    <Circle cx="60" cy="65" r="8" fill="#FFB6D9" />
    <Circle cx="55" cy="65" r="6" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="65" cy="65" r="6" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="60" cy="60" r="6" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="60" cy="70" r="6" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="60" cy="65" r="4" fill="#FFD4E5" />
  </Svg>
);

// Growing flower stage - larger flower with more petals
const GrowingTreeSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    {/* Stem */}
    <Path
      d="M 60 100 L 60 55"
      stroke="#228B22"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Leaves */}
    <Path
      d="M 60 75 Q 50 70 55 65 Q 60 70 60 75"
      fill="#32CD32"
      opacity="0.8"
    />
    <Path
      d="M 60 75 Q 70 70 65 65 Q 60 70 60 75"
      fill="#32CD32"
      opacity="0.8"
    />
    {/* Larger flower */}
    <Circle cx="60" cy="50" r="12" fill="#FFB6D9" />
    <Circle cx="50" cy="50" r="10" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="70" cy="50" r="10" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="60" cy="40" r="10" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="60" cy="60" r="10" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="60" cy="50" r="6" fill="#FFD4E5" />
  </Svg>
);

// Blooming stage - beautiful flower with many petals
const BloomingSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    {/* Stem */}
    <Path
      d="M 60 100 L 60 45"
      stroke="#228B22"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Leaves */}
    <Path
      d="M 60 70 Q 45 65 50 60 Q 60 65 60 70"
      fill="#32CD32"
      opacity="0.8"
    />
    <Path
      d="M 60 70 Q 75 65 70 60 Q 60 65 60 70"
      fill="#32CD32"
      opacity="0.8"
    />
    {/* Blooming flower - many petals */}
    <Circle cx="60" cy="40" r="15" fill="#FFB6D9" />
    <Circle cx="48" cy="40" r="13" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="72" cy="40" r="13" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="60" cy="28" r="13" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="60" cy="52" r="13" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="52" cy="32" r="11" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="68" cy="32" r="11" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="52" cy="48" r="11" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="68" cy="48" r="11" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="60" cy="40" r="8" fill="#FFD4E5" />
  </Svg>
);

// Mature garden stage - multiple flowers
const MatureGardenSVG: React.FC<{ size: number; scale: number; color: string }> = ({
  size,
  scale,
  color,
}) => (
  <Svg width={size} height={size} viewBox="0 0 120 120">
    {/* Main stem */}
    <Path
      d="M 60 100 L 60 35"
      stroke="#228B22"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Multiple leaves */}
    <Path
      d="M 60 60 Q 40 55 45 50 Q 60 55 60 60"
      fill="#32CD32"
      opacity="0.8"
    />
    <Path
      d="M 60 60 Q 80 55 75 50 Q 60 55 60 60"
      fill="#32CD32"
      opacity="0.8"
    />
    <Path
      d="M 60 75 Q 50 70 55 65 Q 60 70 60 75"
      fill="#32CD32"
      opacity="0.7"
    />
    {/* Main large flower */}
    <Circle cx="60" cy="30" r="18" fill="#FFB6D9" />
    <Circle cx="45" cy="30" r="16" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="75" cy="30" r="16" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="60" cy="15" r="16" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="60" cy="45" r="16" fill="#FFB6D9" opacity="0.95" />
    <Circle cx="50" cy="22" r="14" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="70" cy="22" r="14" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="50" cy="38" r="14" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="70" cy="38" r="14" fill="#FFB6D9" opacity="0.9" />
    <Circle cx="60" cy="30" r="10" fill="#FFD4E5" />
    
    {/* Smaller side flowers */}
    <Circle cx="40" cy="50" r="8" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="35" cy="50" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="45" cy="50" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="40" cy="45" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="40" cy="55" r="6" fill="#FFB6D9" opacity="0.7" />
    
    <Circle cx="80" cy="50" r="8" fill="#FFB6D9" opacity="0.8" />
    <Circle cx="75" cy="50" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="85" cy="50" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="80" cy="45" r="6" fill="#FFB6D9" opacity="0.7" />
    <Circle cx="80" cy="55" r="6" fill="#FFB6D9" opacity="0.7" />
  </Svg>
);

