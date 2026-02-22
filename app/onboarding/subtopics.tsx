import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { interests } from '../../data/categories';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { SubTopic } from '../../types';
import { getRecommendedSubTopics } from '../../utils/quizAlgorithm';

export default function SubTopics() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { preferences, updateSubTopics } = useUserPreferences();
  const [selected, setSelected] = useState<SubTopic[]>([]);

  const selectedInterests = interests.filter(
    (i) => preferences?.selectedInterests.includes(i.id)
  );

  // Pre-select recommended sub-topics from quiz results
  useEffect(() => {
    if (preferences?.quizResults && preferences.selectedInterests.length > 0) {
      const recommended = getRecommendedSubTopics(
        preferences.quizResults,
        preferences.selectedInterests
      );
      setSelected(recommended);
    }
  }, [preferences?.quizResults, preferences?.selectedInterests]);

  const toggleSubTopic = (subTopicId: SubTopic) => {
    setSelected((prev) =>
      prev.includes(subTopicId)
        ? prev.filter((id) => id !== subTopicId)
        : [...prev, subTopicId]
    );
  };

  const handleContinue = async () => {
    await updateSubTopics(selected);
    router.push('/onboarding/complete');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose your topics</Text>
        <Text style={styles.subtitle}>
          {preferences?.quizResults
            ? "We've suggested topics based on your personality. Adjust as you like!"
            : 'Pick specific areas you want to explore.'}
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.sectionsContainer}
        showsVerticalScrollIndicator={false}
      >
        {selectedInterests.map((interest) => (
          <View key={interest.id} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionEmoji}>{interest.emoji}</Text>
              <Text style={styles.sectionLabel}>{interest.label}</Text>
            </View>

            <View style={styles.chipsContainer}>
              {interest.subTopics.map((subTopic) => {
                const isSelected = selected.includes(subTopic.id);
                return (
                  <Pressable
                    key={subTopic.id}
                    onPress={() => toggleSubTopic(subTopic.id)}
                    style={({ pressed }) => [
                      styles.chip,
                      pressed && styles.chipPressed,
                    ]}
                  >
                    {isSelected ? (
                      <LinearGradient
                        colors={interest.gradientColors}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.chipGradient}
                      >
                        <Text style={styles.chipEmoji}>{subTopic.emoji}</Text>
                        <Text style={styles.chipLabel}>{subTopic.label}</Text>
                        <Text style={styles.chipCheck}>✓</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.chipInner}>
                        <Text style={styles.chipEmoji}>{subTopic.emoji}</Text>
                        <Text style={styles.chipLabelUnselected}>{subTopic.label}</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.bottomSection, { paddingBottom: insets.bottom + 20 }]}>
        <Text style={styles.selectedCount}>
          {selected.length} topic{selected.length !== 1 ? 's' : ''} selected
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
  sectionsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 32,
  },
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionEmoji: {
    fontSize: 24,
  },
  sectionLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  chipsContainer: {
    gap: 10,
  },
  chip: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  chipPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  chipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 10,
    borderRadius: 14,
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 10,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 14,
  },
  chipEmoji: {
    fontSize: 20,
  },
  chipLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  chipLabelUnselected: {
    fontSize: 16,
    fontWeight: '600',
    color: '#888',
    flex: 1,
  },
  chipCheck: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.8)',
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
