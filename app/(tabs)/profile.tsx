import { View, Text, StyleSheet, Pressable, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { interests } from '../../data/categories';
import { quotes } from '../../data/quotes';
import { BroadInterest, SubTopic, PersonalityDimension } from '../../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GlowIcon from '../../components/GlowIcon';

const dimensionLabels: Record<PersonalityDimension, string> = {
  analytical: 'Analytical',
  creative: 'Creative',
  ambitious: 'Ambitious',
  empathetic: 'Empathetic',
  pragmatic: 'Pragmatic',
  curious: 'Curious',
};

const dimensionIcons: Record<PersonalityDimension, string> = {
  analytical: '🔬',
  creative: '🎨',
  ambitious: '🚀',
  empathetic: '💗',
  pragmatic: '⚙️',
  curious: '🔍',
};

export default function Profile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { preferences, updateInterests, updateSubTopics } = useUserPreferences();

  const selectedInterests = preferences?.selectedInterests || [];
  const selectedSubTopics = preferences?.selectedSubTopics || [];
  const savedCount = preferences?.savedQuotes.length || 0;
  const quizResults = preferences?.quizResults;

  // Get top 3 personality dimensions
  const topDimensions = quizResults
    ? (Object.entries(quizResults.scores) as [PersonalityDimension, number][])
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
    : [];

  const toggleInterest = async (interestId: BroadInterest) => {
    const newInterests = selectedInterests.includes(interestId)
      ? selectedInterests.filter((id) => id !== interestId)
      : [...selectedInterests, interestId];

    if (newInterests.length > 0) {
      await updateInterests(newInterests);

      if (!newInterests.includes(interestId)) {
        const interest = interests.find((i) => i.id === interestId);
        if (interest) {
          const subTopicIds = interest.subTopics.map((s) => s.id);
          const filteredSubTopics = selectedSubTopics.filter(
            (st) => !subTopicIds.includes(st)
          );
          await updateSubTopics(filteredSubTopics);
        }
      }
    }
  };

  const toggleSubTopic = async (subTopicId: SubTopic) => {
    const newSubTopics = selectedSubTopics.includes(subTopicId)
      ? selectedSubTopics.filter((id) => id !== subTopicId)
      : [...selectedSubTopics, subTopicId];

    if (newSubTopics.length > 0) {
      await updateSubTopics(newSubTopics);
    }
  };

  const handleRetakeQuiz = () => {
    router.push('/onboarding/quiz');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset App',
      'This will clear all your data and restart the onboarding. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace('/');
          },
        },
      ]
    );
  };

  const activeInterests = interests.filter((i) =>
    selectedInterests.includes(i.id)
  );

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>G</Text>
        </LinearGradient>
        <Text style={styles.title}>Grow</Text>
        <Text style={styles.subtitle}>Feed your mind with wisdom</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{savedCount}</Text>
          <Text style={styles.statLabel}>Saved</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{quotes.length}</Text>
          <Text style={styles.statLabel}>Quotes</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{selectedSubTopics.length}</Text>
          <Text style={styles.statLabel}>Topics</Text>
        </View>
      </View>

      {/* Personality Summary */}
      {topDimensions.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Personality</Text>
          <Text style={styles.sectionSubtitle}>
            Based on your quiz answers
          </Text>
          <View style={styles.dimensionsContainer}>
            {topDimensions.map(([dim, score]) => {
              const maxScore = Math.max(...Object.values(quizResults!.scores));
              const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;
              return (
                <View key={dim} style={styles.dimensionRow}>
                  <Text style={styles.dimensionEmoji}>{dimensionIcons[dim]}</Text>
                  <Text style={styles.dimensionLabel}>{dimensionLabels[dim]}</Text>
                  <View style={styles.dimensionBar}>
                    <LinearGradient
                      colors={['#667eea', '#764ba2']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.dimensionFill, { width: `${percentage}%` as any }]}
                    />
                  </View>
                  <Text style={styles.dimensionScore}>{score}</Text>
                </View>
              );
            })}
          </View>
          <Pressable
            onPress={handleRetakeQuiz}
            style={({ pressed }) => [
              styles.retakeButton,
              pressed && styles.retakeButtonPressed,
            ]}
          >
            <GlowIcon name="refresh-outline" size={18} color="#667eea" />
            <Text style={styles.retakeText}>Retake Quiz</Text>
          </Pressable>
        </View>
      )}

      {/* Broad Interests */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Interests</Text>
        <Text style={styles.sectionSubtitle}>
          Tap to toggle your broad interests
        </Text>
        <View style={styles.chipsGrid}>
          {interests.map((interest) => {
            const isSelected = selectedInterests.includes(interest.id);
            return (
              <Pressable
                key={interest.id}
                onPress={() => toggleInterest(interest.id)}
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
                    <Text style={styles.chipEmoji}>{interest.emoji}</Text>
                    <Text style={styles.chipLabel}>{interest.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.chipInner}>
                    <Text style={styles.chipEmoji}>{interest.emoji}</Text>
                    <Text style={styles.chipLabelInactive}>{interest.label}</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Sub-Topics */}
      {activeInterests.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Topics</Text>
          <Text style={styles.sectionSubtitle}>
            Fine-tune which topics appear in your feed
          </Text>
          {activeInterests.map((interest) => (
            <View key={interest.id} style={styles.topicGroup}>
              <Text style={styles.topicGroupLabel}>
                {interest.emoji} {interest.label}
              </Text>
              <View style={styles.chipsGrid}>
                {interest.subTopics.map((subTopic) => {
                  const isSelected = selectedSubTopics.includes(subTopic.id);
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
                        </LinearGradient>
                      ) : (
                        <View style={styles.chipInner}>
                          <Text style={styles.chipEmoji}>{subTopic.emoji}</Text>
                          <Text style={styles.chipLabelInactive}>
                            {subTopic.label}
                          </Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={[styles.section, { paddingBottom: insets.bottom + 100 }]}>
        <Pressable
          onPress={handleReset}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed,
          ]}
        >
          <Text style={styles.resetButtonText}>Reset App</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#333',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  dimensionsContainer: {
    gap: 14,
    marginBottom: 16,
  },
  dimensionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dimensionEmoji: {
    fontSize: 18,
  },
  dimensionLabel: {
    fontSize: 14,
    color: '#ccc',
    fontWeight: '500',
    width: 80,
  },
  dimensionBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#1a1a1a',
    borderRadius: 4,
    overflow: 'hidden',
  },
  dimensionFill: {
    height: '100%',
    borderRadius: 4,
  },
  dimensionScore: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
    width: 24,
    textAlign: 'right',
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#1a1a1a',
    paddingVertical: 12,
    borderRadius: 12,
  },
  retakeButtonPressed: {
    backgroundColor: '#252525',
  },
  retakeText: {
    color: '#667eea',
    fontSize: 15,
    fontWeight: '600',
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  chipPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  chipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1a1a1a',
    borderRadius: 24,
    gap: 6,
  },
  chipEmoji: {
    fontSize: 16,
  },
  chipLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
  },
  chipLabelInactive: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  topicGroup: {
    marginBottom: 16,
  },
  topicGroupLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#aaa',
    marginBottom: 10,
  },
  resetButton: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonPressed: {
    backgroundColor: '#252525',
  },
  resetButtonText: {
    color: '#ff4444',
    fontSize: 16,
    fontWeight: '500',
  },
});
