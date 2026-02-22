import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserPreferences, LocalComment, QuizResults } from '../types';

const PREFERENCES_KEY = '@grow_preferences';

const defaultPreferences: UserPreferences = {
  hasCompletedOnboarding: false,
  selectedInterests: [],
  selectedSubTopics: [],
  savedQuotes: [],
  likedQuotes: [],
  comments: [],
  engagement: {},
};

export const getPreferences = async (): Promise<UserPreferences> => {
  try {
    const data = await AsyncStorage.getItem(PREFERENCES_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Migration: old format or old interest IDs
      if (parsed.selectedCategories || parsed.selectedInterests?.includes('administration')) {
        return { ...defaultPreferences, hasCompletedOnboarding: false };
      }
      return { ...defaultPreferences, ...parsed };
    }
    return defaultPreferences;
  } catch {
    return defaultPreferences;
  }
};

export const savePreferences = async (preferences: Partial<UserPreferences>): Promise<void> => {
  try {
    const current = await getPreferences();
    const updated = { ...current, ...preferences };
    await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save preferences:', error);
  }
};

export const toggleSavedQuote = async (quoteId: string): Promise<boolean> => {
  const prefs = await getPreferences();
  const isSaved = prefs.savedQuotes.includes(quoteId);
  const updatedSaved = isSaved
    ? prefs.savedQuotes.filter((id) => id !== quoteId)
    : [...prefs.savedQuotes, quoteId];
  await savePreferences({ savedQuotes: updatedSaved });
  return !isSaved;
};

export const toggleLikedQuote = async (quoteId: string): Promise<boolean> => {
  const prefs = await getPreferences();
  const isLiked = prefs.likedQuotes.includes(quoteId);
  const updatedLiked = isLiked
    ? prefs.likedQuotes.filter((id) => id !== quoteId)
    : [...prefs.likedQuotes, quoteId];
  await savePreferences({ likedQuotes: updatedLiked });
  return !isLiked;
};

export const addComment = async (quoteId: string, text: string): Promise<LocalComment> => {
  const prefs = await getPreferences();
  const comment: LocalComment = {
    id: Date.now().toString(),
    quoteId,
    text,
    timestamp: Date.now(),
  };
  await savePreferences({ comments: [...prefs.comments, comment] });
  return comment;
};

export const deleteComment = async (commentId: string): Promise<void> => {
  const prefs = await getPreferences();
  await savePreferences({
    comments: prefs.comments.filter((c) => c.id !== commentId),
  });
};

export const saveQuizResults = async (results: QuizResults): Promise<void> => {
  await savePreferences({ quizResults: results });
};

export const trackEngagement = async (quoteId: string, seconds: number): Promise<void> => {
  const prefs = await getPreferences();
  const currentTime = prefs.engagement[quoteId] || 0;
  await savePreferences({
    engagement: { ...prefs.engagement, [quoteId]: currentTime + seconds },
  });
};
