import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  FadeIn,
  SlideInRight,
} from 'react-native-reanimated';
import { quizQuestions } from '../../data/quizQuestions';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { PersonalityDimension, QuizResults } from '../../types';
import { getDefaultScores } from '../../utils/quizAlgorithm';

const { width } = Dimensions.get('window');

export default function Quiz() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { updateQuizResults } = useUserPreferences();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<PersonalityDimension, number>>(getDefaultScores());

  const question = quizQuestions[currentIndex];
  const progress = (currentIndex + 1) / quizQuestions.length;
  const progressWidth = useSharedValue(progress);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%` as any,
  }));

  const handleSelect = async (optionId: string) => {
    if (selectedOption) return;
    setSelectedOption(optionId);

    const option = question.options.find((o) => o.id === optionId);
    if (!option) return;

    // Accumulate scores
    const newScores = { ...scores };
    for (const [dim, val] of Object.entries(option.scores)) {
      newScores[dim as PersonalityDimension] += val as number;
    }
    setScores(newScores);

    // Short delay before next question
    setTimeout(async () => {
      if (currentIndex < quizQuestions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
        progressWidth.value = withTiming((currentIndex + 2) / quizQuestions.length, {
          duration: 300,
        });
      } else {
        // Quiz complete - save results
        const results: QuizResults = {
          scores: newScores,
          completedAt: Date.now(),
        };
        await updateQuizResults(results);
        router.push('/onboarding/survey');
      }
    }, 400);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, progressStyle]}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </View>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {quizQuestions.length}
        </Text>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionLabel}>Question {currentIndex + 1}</Text>
        <Text style={styles.questionText}>{question.question}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {question.options.map((option, index) => {
          const isSelected = selectedOption === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => handleSelect(option.id)}
              disabled={selectedOption !== null}
              style={({ pressed }) => [
                styles.optionCard,
                pressed && !selectedOption && styles.optionPressed,
              ]}
            >
              {isSelected ? (
                <LinearGradient
                  colors={['#667eea', '#764ba2']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.optionGradient}
                >
                  <View style={styles.optionIndexSelected}>
                    <Text style={styles.optionIndexTextSelected}>
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>
                  <Text style={styles.optionLabelSelected}>{option.label}</Text>
                </LinearGradient>
              ) : (
                <View
                  style={[
                    styles.optionInner,
                    selectedOption !== null && styles.optionDimmed,
                  ]}
                >
                  <View style={styles.optionIndex}>
                    <Text style={styles.optionIndexText}>
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>
                  <Text style={styles.optionLabel}>{option.label}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <Text style={styles.footerText}>
          Choose what feels most natural to you
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  progressContainer: {
    paddingHorizontal: 24,
    marginBottom: 40,
    gap: 8,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#1a1a1a',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressText: {
    color: '#666',
    fontSize: 13,
    textAlign: 'right',
  },
  questionContainer: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  questionLabel: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  questionText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 36,
  },
  optionsContainer: {
    paddingHorizontal: 24,
    gap: 14,
    flex: 1,
  },
  optionCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  optionPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  optionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
    borderRadius: 16,
  },
  optionInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    borderRadius: 16,
  },
  optionDimmed: {
    opacity: 0.4,
  },
  optionIndex: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIndexSelected: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIndexText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#888',
  },
  optionIndexTextSelected: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  optionLabel: {
    fontSize: 17,
    color: '#ccc',
    fontWeight: '500',
    flex: 1,
  },
  optionLabelSelected: {
    fontSize: 17,
    color: '#fff',
    fontWeight: '600',
    flex: 1,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  footerText: {
    textAlign: 'center',
    color: '#444',
    fontSize: 14,
  },
});
