import { useCallback, useRef, useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Dimensions, ViewToken } from 'react-native';
import WisdomCard from '../../components/WisdomCard';
import CommentModal from '../../components/CommentModal';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { useSpeech } from '../../hooks/useSpeech';
import { getQuotesBySubTopics } from '../../data/quotes';
import { shareQuote } from '../../utils/share';
import { Quote } from '../../types';

const { height } = Dimensions.get('window');

export default function Feed() {
  const {
    preferences,
    toggleSaved,
    isQuoteSaved,
    toggleLiked,
    isQuoteLiked,
    addQuoteComment,
    getQuoteComments,
    deleteQuoteComment,
  } = useUserPreferences();

  const { speak, stop, isSpeaking, currentQuoteId, isAvailable: speechAvailable } = useSpeech();

  const [feedQuotes, setFeedQuotes] = useState<Quote[]>([]);
  const [commentModalVisible, setCommentModalVisible] = useState(false);
  const [activeQuoteId, setActiveQuoteId] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    if (preferences?.selectedSubTopics) {
      const filtered = getQuotesBySubTopics(preferences.selectedSubTopics);
      const shuffled = [...filtered].sort(() => Math.random() - 0.5);
      setFeedQuotes(shuffled);
    }
  }, [preferences?.selectedSubTopics]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        currentIndexRef.current = viewableItems[0].index ?? 0;
        // Stop speech when scrolling to a different card
        const visibleId = viewableItems[0].item?.id;
        if (isSpeaking && currentQuoteId && visibleId !== currentQuoteId) {
          stop();
        }
      }
    },
    [isSpeaking, currentQuoteId, stop]
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const handleSave = useCallback(
    async (quoteId: string) => {
      await toggleSaved(quoteId);
    },
    [toggleSaved]
  );

  const handleLike = useCallback(
    async (quoteId: string) => {
      await toggleLiked(quoteId);
    },
    [toggleLiked]
  );

  const handleComment = useCallback((quoteId: string) => {
    setActiveQuoteId(quoteId);
    setCommentModalVisible(true);
  }, []);

  const handleShare = useCallback(async (quote: Quote) => {
    await shareQuote(quote);
  }, []);

  const handleSpeak = useCallback(
    (quote: Quote) => {
      const fullText = `${quote.text}. By ${quote.author}. ${quote.excerpt || ''}`;
      speak(fullText, quote.id);
    },
    [speak]
  );

  const renderItem = useCallback(
    ({ item }: { item: Quote }) => (
      <WisdomCard
        quote={item}
        isSaved={isQuoteSaved(item.id)}
        isLiked={isQuoteLiked(item.id)}
        commentCount={getQuoteComments(item.id).length}
        onSave={() => handleSave(item.id)}
        onLike={() => handleLike(item.id)}
        onComment={() => handleComment(item.id)}
        onShare={() => handleShare(item)}
        isSpeaking={isSpeaking && currentQuoteId === item.id}
        onSpeak={speechAvailable ? () => handleSpeak(item) : undefined}
      />
    ),
    [isQuoteSaved, isQuoteLiked, getQuoteComments, handleSave, handleLike, handleComment, handleShare, handleSpeak, isSpeaking, currentQuoteId, speechAvailable]
  );

  const keyExtractor = useCallback((item: Quote) => item.id, []);

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: height,
      offset: height * index,
      index,
    }),
    []
  );

  if (feedQuotes.length === 0) {
    return <View style={styles.container} />;
  }

  const activeComments = activeQuoteId ? getQuoteComments(activeQuoteId) : [];

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={feedQuotes}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        getItemLayout={getItemLayout}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        initialNumToRender={2}
        maxToRenderPerBatch={3}
        windowSize={5}
        removeClippedSubviews
      />

      <CommentModal
        visible={commentModalVisible}
        comments={activeComments}
        onClose={() => setCommentModalVisible(false)}
        onSubmit={(text) => {
          if (activeQuoteId) addQuoteComment(activeQuoteId, text);
        }}
        onDelete={deleteQuoteComment}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
});
