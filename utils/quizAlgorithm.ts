import { BroadInterest, PersonalityDimension, QuizResults, SubTopic } from '../types';
import { interests } from '../data/categories';

// Weight profiles: how much each dimension matters for each interest
const interestWeights: Record<BroadInterest, Record<PersonalityDimension, number>> = {
  tech: { analytical: 0.4, creative: 0.1, ambitious: 0.1, empathetic: 0.0, pragmatic: 0.1, curious: 0.3 },
  business: { analytical: 0.1, creative: 0.1, ambitious: 0.3, empathetic: 0.1, pragmatic: 0.3, curious: 0.1 },
  politics: { analytical: 0.1, creative: 0.1, ambitious: 0.2, empathetic: 0.3, pragmatic: 0.1, curious: 0.2 },
  science: { analytical: 0.3, creative: 0.1, ambitious: 0.0, empathetic: 0.1, pragmatic: 0.0, curious: 0.5 },
  creativity: { analytical: 0.0, creative: 0.4, ambitious: 0.1, empathetic: 0.2, pragmatic: 0.1, curious: 0.2 },
  'personal-growth': { analytical: 0.1, creative: 0.1, ambitious: 0.2, empathetic: 0.3, pragmatic: 0.1, curious: 0.2 },
};

const dimensions: PersonalityDimension[] = [
  'analytical', 'creative', 'ambitious', 'empathetic', 'pragmatic', 'curious',
];

function computeAffinity(
  userScores: Record<PersonalityDimension, number>,
  weights: Record<PersonalityDimension, number>
): number {
  return dimensions.reduce((sum, dim) => sum + (userScores[dim] || 0) * weights[dim], 0);
}

export function getRecommendedInterests(quizResults: QuizResults): BroadInterest[] {
  const ranked = interests
    .map((interest) => ({
      id: interest.id,
      score: computeAffinity(quizResults.scores, interestWeights[interest.id]),
    }))
    .sort((a, b) => b.score - a.score);

  // Return top 3
  return ranked.slice(0, 3).map((r) => r.id);
}

export function getRecommendedSubTopics(
  quizResults: QuizResults,
  selectedInterests: BroadInterest[]
): SubTopic[] {
  const recommended: SubTopic[] = [];

  for (const interestId of selectedInterests) {
    const interest = interests.find((i) => i.id === interestId);
    if (!interest) continue;

    // For each interest, pick the first 2 sub-topics (could be more sophisticated)
    // Use a simple heuristic: analytical users get more technical sub-topics,
    // creative users get more expressive ones, etc.
    const topDimension = dimensions.reduce((best, dim) =>
      (quizResults.scores[dim] || 0) > (quizResults.scores[best] || 0) ? dim : best
    );

    // Take first 2 sub-topics as defaults (they're ordered by relevance in categories.ts)
    const picks = interest.subTopics.slice(0, 2).map((s) => s.id);
    recommended.push(...picks);
  }

  return recommended;
}

export function getDefaultScores(): Record<PersonalityDimension, number> {
  return { analytical: 0, creative: 0, ambitious: 0, empathetic: 0, pragmatic: 0, curious: 0 };
}
