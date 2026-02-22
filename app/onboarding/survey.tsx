import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { interests } from '../../data/categories';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { BroadInterest } from '../../types';
import { getRecommendedInterests } from '../../utils/quizAlgorithm';

export default function Survey() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { preferences, updateInterests } = useUserPreferences();
  const [selected, setSelected] = useState<BroadInterest[]>([]);

  // Pre-select recommended interests from quiz results
  useEffect(() => {
    if (preferences?.quizResults) {
      const recommended = getRecommendedInterests(preferences.quizResults);
      setSelected(recommended);
    }
  }, [preferences?.quizResults]);

  const toggleInterest = (interestId: BroadInterest) => {
    setSelected((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleContinue = async () => {
    await updateInterests(selected);
    router.push('/onboarding/subtopics');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <View style={styles.header}>
        <Text style={styles.title}>What attracts you most?</Text>
        <Text style={styles.subtitle}>
          {preferences?.quizResults
            ? "We've pre-selected interests based on your quiz. Feel free to adjust!"
            : 'Pick the areas that spark your curiosity.'}
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.interestsContainer}
        showsVerticalScrollIndicator={false}
      >
        {interests.map((interest) => {
          const isSelected = selected.includes(interest.id);
          return (
            <Pressable
              key={interest.id}
              onPress={() => toggleInterest(interest.id)}
              style={({ pressed }) => [
                styles.interestCard,
                pressed && styles.interestPressed,
              ]}
            >
              {isSelected ? (
                <LinearGradient
                  colors={interest.gradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.interestGradient}
                >
                  <Text style={styles.interestEmoji}>{interest.emoji}</Text>
                  <Text style={styles.interestLabel}>{interest.label}</Text>
                  <Text style={styles.subTopicPreview}>
                    {interest.subTopics.map((s) => s.emoji).join('  ')}
                  </Text>
                  <View style={styles.checkmark}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                </LinearGradient>
              ) : (
                <View style={styles.interestInner}>
                  <Text style={styles.interestEmoji}>{interest.emoji}</Text>
                  <Text style={styles.interestLabelUnselected}>{interest.label}</Text>
                  <Text style={styles.subTopicPreviewUnselected}>
                    {interest.subTopics.map((s) => s.emoji).join('  ')}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={[styles.bottomSection, { paddingBottom: insets.bottom + 20 }]}>
        <Text style={styles.selectedCount}>
          {selected.length} selected
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            selected.length === 0 && styles.buttonDisabled,
            pressed && selected.length > 0 && styles.buttonPressed,
          ]}
          onPress={handleContinue}
          disabled={selected.length === 0}
        >
          <LinearGradient
            colors={selected.length > 0 ? ['#667eea', '#764ba2'] : ['#333', '#333']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={[styles.buttonText, selected.length === 0 && styles.buttonTextDisabled]}>
              Continue
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    lineHeight: 24,
  },
  scrollView: {
    flex: 1,
  },
  interestsContainer: {
    paddingHorizontal: 24,
    gap: 16,
    paddingBottom: 24,
  },
  interestCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  interestPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  interestGradient: {
    padding: 28,
    alignItems: 'center',
    position: 'relative',
    borderRadius: 20,
  },
  interestInner: {
    padding: 28,
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 20,
  },
  interestEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  interestLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  interestLabelUnselected: {
    fontSize: 20,
    fontWeight: '700',
    color: '#888',
    marginBottom: 8,
  },
  subTopicPreview: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 4,
  },
  subTopicPreviewUnselected: {
    fontSize: 20,
    color: '#555',
    letterSpacing: 4,
  },
  checkmark: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
  },
  selectedCount: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 12,
    fontSize: 14,
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  buttonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextDisabled: {
    color: '#666',
  },
});
