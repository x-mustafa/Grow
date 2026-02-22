import { View, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useEffect as useReanimatedEffect,
} from 'react-native-reanimated';
import { useEffect } from 'react';

interface GlowIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  glowColor?: string;
  isActive?: boolean;
  activeColor?: string;
}

export default function GlowIcon({
  name,
  size = 26,
  color = 'rgba(255,255,255,0.7)',
  glowColor,
  isActive = false,
  activeColor,
}: GlowIconProps) {
  const resolvedColor = isActive ? (activeColor || color) : color;
  const resolvedGlow = glowColor || resolvedColor;
  const glowOpacity = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    glowOpacity.value = withTiming(isActive ? 1 : 0, { duration: 200 });
  }, [isActive]);

  const glowStyle = useAnimatedStyle(() => ({
    shadowOpacity: glowOpacity.value * 0.8,
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        {
          shadowColor: resolvedGlow,
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: isActive ? 12 : 0,
          ...Platform.select({
            web: isActive
              ? { filter: `drop-shadow(0 0 8px ${resolvedGlow}60)` } as any
              : {},
          }),
        },
        glowStyle,
      ]}
    >
      <Ionicons name={name} size={size} color={resolvedColor} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
