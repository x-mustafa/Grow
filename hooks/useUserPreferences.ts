import { useState, useEffect, useCallback } from 'react';
import { UserPreferences, BroadInterest, SubTopic, QuizResults } from '../types';
import {
  getPreferences,
  savePreferences,
  toggleSavedQuote,
  toggleLikedQuote,
  addComment as addCommentToStorage,
  deleteComment as deleteCommentFromStorage,
  saveQuizResults,
} from '../utils/storage';

export const useUserPreferences = () => {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    const prefs = await getPreferences();
    setPreferences(prefs);
    setLoading(false);
  };

  const updateInterests = useCallback(async (interests: BroadInterest[]) => {
    await savePreferences({ selectedInterests: interests });
    setPreferences((prev) => prev ? { ...prev, selectedInterests: interests } : null);
  }, []);

  const updateSubTopics = useCallback(async (subTopics: SubTopic[]) => {
    await savePreferences({ selectedSubTopics: subTopics });
    setPreferences((prev) => prev ? { ...prev, selectedSubTopics: subTopics } : null);
  }, []);

  const updateQuizResults = useCallback(async (results: QuizResults) => {
    await saveQuizResults(results);
    setPreferences((prev) => prev ? { ...prev, quizResults: results } : null);
  }, []);

  const completeOnboarding = useCallback(async () => {
    await savePreferences({ hasCompletedOnboarding: true });
    setPreferences((prev) => prev ? { ...prev, hasCompletedOnboarding: true } : null);
  }, []);

  const toggleSaved = useCallback(async (quoteId: string) => {
    const isSaved = await toggleSavedQuote(quoteId);
    setPreferences((prev) => {
      if (!prev) return null;
      const savedQuotes = isSaved
        ? [...prev.savedQuotes, quoteId]
        : prev.savedQuotes.filter((id) => id !== quoteId);
      return { ...prev, savedQuotes };
    });
    return isSaved;
  }, []);

  const isQuoteSaved = useCallback((quoteId: string) => {
    return preferences?.savedQuotes.includes(quoteId) ?? false;
  }, [preferences?.savedQuotes]);

  const toggleLiked = useCallback(async (quoteId: string) => {
    const isLiked = await toggleLikedQuote(quoteId);
    setPreferences((prev) => {
      if (!prev) return null;
      const likedQuotes = isLiked
        ? [...prev.likedQuotes, quoteId]
        : prev.likedQuotes.filter((id) => id !== quoteId);
      return { ...prev, likedQuotes };
    });
    return isLiked;
  }, []);

  const isQuoteLiked = useCallback((quoteId: string) => {
    return preferences?.likedQuotes.includes(quoteId) ?? false;
  }, [preferences?.likedQuotes]);

  const addQuoteComment = useCallback(async (quoteId: string, text: string) => {
    const comment = await addCommentToStorage(quoteId, text);
    setPreferences((prev) => {
      if (!prev) return null;
      return { ...prev, comments: [...prev.comments, comment] };
    });
    return comment;
  }, []);

  const getQuoteComments = useCallback((quoteId: string) => {
    return preferences?.comments.filter((c) => c.quoteId === quoteId) ?? [];
  }, [preferences?.comments]);

  const deleteQuoteComment = useCallback(async (commentId: string) => {
    await deleteCommentFromStorage(commentId);
    setPreferences((prev) => {
      if (!prev) return null;
      return { ...prev, comments: prev.comments.filter((c) => c.id !== commentId) };
    });
  }, []);

  return {
    preferences,
    loading,
    updateInterests,
    updateSubTopics,
    updateQuizResults,
    completeOnboarding,
    toggleSaved,
    isQuoteSaved,
    toggleLiked,
    isQuoteLiked,
    addQuoteComment,
    getQuoteComments,
    deleteQuoteComment,
    reload: loadPreferences,
  };
};
