import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';

interface FlowerSVGProps {
  type: string;
  size?: number;
  x?: number;
  y?: number;
}

export const FlowerSVG: React.FC<FlowerSVGProps> = ({
  type,
  size = 80,
  x = 0,
  y = 0,
}) => {
  // Map flower types to different SVG designs
  const flowerDesigns: Record<string, React.ReactElement> = {
    '🌸': <CherryBlossom />,
    '🌺': <Hibiscus />,
    '🌻': <Sunflower />,
    '🌷': <Tulip />,
    '🌹': <Rose />,
    '🌼': <Daisy />,
    '🌿': <Clover />,
    '🍀': <FourLeafClover />,
    default: <SimpleFlower />,
  };

  return (
    <View style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <G transform="translate(50, 50)">
          {flowerDesigns[type] || flowerDesigns.default}
        </G>
      </Svg>
    </View>
  );
};

// Cherry Blossom - simple 5 petal
const CherryBlossom = () => (
  <>
    {[0, 72, 144, 216, 288].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = Math.cos(rad) * 0;
      const y = Math.sin(rad) * -28;
      return (
        <G key={i} transform={`rotate(${angle} 0 0)`}>
          <Path
            d="M 0,-28 Q -5,-34 -10,-28 Q -10,-20 -5,-16 Q 0,-20 0,-28 Z"
            fill="#FFB6D9"
          />
        </G>
      );
    })}
    <Circle cx="0" cy="0" r="7" fill="#FFD4E5" />
  </>
);

// Hibiscus
const Hibiscus = () => (
  <>
    {[0, 72, 144, 216, 288].map((angle, i) => (
      <G key={i} transform={`rotate(${angle} 0 0)`}>
        <Path
          d="M 0,-32 Q -6,-38 -12,-32 Q -15,-22 -9,-16 Q -3,-12 0,-18 Q 0,-32 0,-32 Z"
          fill="#FF1493"
        />
      </G>
    ))}
    <Circle cx="0" cy="0" r="10" fill="#FFD700" />
    <Circle cx="0" cy="0" r="7" fill="#FFA500" />
  </>
);

// Sunflower
const Sunflower = () => (
  <>
    {Array.from({ length: 16 }, (_, i) => {
      const angle = (i * 360) / 16;
      return (
        <G key={i} transform={`rotate(${angle} 0 0)`}>
          <Path
            d="M 0,-10 L 0,-38 L 4,-34 L 0,-38 L -4,-34 Z"
            fill="#FFD700"
          />
        </G>
      );
    })}
    <Circle cx="0" cy="0" r="12" fill="#8B4513" />
  </>
);

// Tulip
const Tulip = () => (
  <>
    <Path
      d="M 0,30 L 0,40"
      stroke="#228B22"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <Path
      d="M 0,30 Q -8,22 -6,12 Q -3,15 0,28"
      fill="#32CD32"
    />
    <Path
      d="M 0,30 Q 8,22 6,12 Q 3,15 0,28"
      fill="#32CD32"
    />
    <Path
      d="M 0,-18 Q -12,-15 -15,-6 Q -15,3 -9,12 Q -4,18 0,22 Q 4,18 9,12 Q 15,3 15,-6 Q 12,-15 0,-18 Z"
      fill="#FF69B4"
    />
  </>
);

// Rose
const Rose = () => (
  <>
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <G key={i} transform={`rotate(${angle} 0 0)`}>
        <Path
          d="M 0,-28 Q -6,-34 -12,-28 Q -15,-18 -9,-12 Q -3,-8 0,-14 Q 0,-28 0,-28 Z"
          fill={i % 2 === 0 ? "#DC143C" : "#FF1493"}
        />
      </G>
    ))}
    <Circle cx="0" cy="0" r="9" fill="#8B0000" />
  </>
);

// Daisy
const Daisy = () => (
  <>
    {Array.from({ length: 12 }, (_, i) => {
      const angle = (i * 360) / 12;
      return (
        <G key={i} transform={`rotate(${angle} 0 0)`}>
          <Path
            d="M 0,-10 L 0,-35 L 3,-32 L 0,-35 L -3,-32 Z"
            fill="#FFFFFF"
          />
        </G>
      );
    })}
    <Circle cx="0" cy="0" r="11" fill="#FFD700" />
  </>
);

// Clover
const Clover = () => {
  const leafPath = "M 0,-12 C -6,-15 -12,-9 -12,-3 C -12,3 -6,8 0,9 C 6,8 12,3 12,-3 C 12,-9 6,-15 0,-12 Z";
  return (
    <>
      <Path d="M 0,30 L 0,40" stroke="#228B22" strokeWidth="2" strokeLinecap="round" />
      <G transform="rotate(0 0 0)">
        <Path d={leafPath} fill="#228B22" />
      </G>
      <G transform="rotate(120 0 0)">
        <Path d={leafPath} fill="#228B22" />
      </G>
      <G transform="rotate(240 0 0)">
        <Path d={leafPath} fill="#228B22" />
      </G>
    </>
  );
};

// Four Leaf Clover
const FourLeafClover = () => {
  const leafPath = "M 0,-12 C -6,-15 -12,-9 -12,-3 C -12,3 -6,8 0,9 C 6,8 12,3 12,-3 C 12,-9 6,-15 0,-12 Z";
  return (
    <>
      <Path d="M 0,30 L 0,40" stroke="#32CD32" strokeWidth="2" strokeLinecap="round" />
      <G transform="rotate(0 0 0)">
        <Path d={leafPath} fill="#32CD32" />
      </G>
      <G transform="rotate(90 0 0)">
        <Path d={leafPath} fill="#32CD32" />
      </G>
      <G transform="rotate(180 0 0)">
        <Path d={leafPath} fill="#32CD32" />
      </G>
      <G transform="rotate(270 0 0)">
        <Path d={leafPath} fill="#32CD32" />
      </G>
      <Circle cx="0" cy="0" r="3" fill="#228B22" />
    </>
  );
};

// Simple Flower - 6 petal
const SimpleFlower = () => (
  <>
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <G key={i} transform={`rotate(${angle} 0 0)`}>
        <Path
          d="M 0,-26 Q -5,-32 -10,-26 Q -10,-18 -5,-14 Q 0,-18 0,-26 Z"
          fill="#FFB6D9"
        />
      </G>
    ))}
    <Circle cx="0" cy="0" r="8" fill="#FFD4E5" />
    <Circle cx="0" cy="0" r="6" fill="#FF69B4" />
  </>
);
