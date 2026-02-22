import { View, Text, StyleSheet, Dimensions, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Quote } from '../types';
import { getSubTopicById } from '../data/categories';
import { getBackgroundForTopic } from '../data/backgrounds';
import GlowIcon from './GlowIcon';

const { width, height } = Dimensions.get('window');

interface WisdomCardProps {
  quote: Quote;
  isSaved: boolean;
  isLiked: boolean;
  commentCount: number;
  onSave: () => void;
  onLike: () => void;
  onComment: () => void;
  onShare?: () => void;
  isSpeaking?: boolean;
  onSpeak?: () => void;
}

export default function WisdomCard({
  quote,
  isSaved,
  isLiked,
  commentCount,
  onSave,
  onLike,
  onComment,
  onShare,
  isSpeaking = false,
  onSpeak,
}: WisdomCardProps) {
  const insets = useSafeAreaInsets();
  const result = getSubTopicById(quote.subTopic);
  const background = getBackgroundForTopic(quote.subTopic);

  const likeScale = useSharedValue(1);

  const handleLike = () => {
    likeScale.value = withSequence(
      withSpring(1.4, { damping: 2, stiffness: 200 }),
      withSpring(1, { damping: 5, stiffness: 200 })
    );
    onLike();
  };

  const likeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: likeScale.value }],
  }));

  return (
    <View style={[styles.container, { height }]}>
      {/* Layer 1: Topic-specific multi-stop gradient */}
      <LinearGradient
        colors={background.colors}
        start={background.start}
        end={background.end}
        style={StyleSheet.absoluteFill}
      />
      {/* Layer 2: Dark overlay for readability */}
      <LinearGradient
        colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.7)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Layer 3: Subtle accent tint */}
      <LinearGradient
        colors={[background.colors[1] + '20', 'transparent']}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 1, y: 0.8 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.content, { paddingTop: insets.top + 60 }]}>
        {result && (
          <View style={styles.subTopicBadge}>
            <Text style={styles.badgeEmoji}>{result.subTopic.emoji}</Text>
            <Text style={styles.badgeLabel}>{result.subTopic.label}</Text>
          </View>
        )}

        <View style={styles.quoteContainer}>
          <Text style={styles.quoteText}>"{quote.text}"</Text>
          <View style={styles.attribution}>
            <Text style={styles.author}>— {quote.author}</Text>
            {quote.source && (
              <Text style={styles.source}>{quote.source}</Text>
            )}
          </View>

          {quote.excerpt && (
            <View style={styles.excerptContainer}>
              <View style={styles.excerptDivider} />
              <ScrollView
                style={styles.excerptScroll}
                nestedScrollEnabled
                showsVerticalScrollIndicator={false}
              >
                <Text style={styles.excerptText}>{quote.excerpt}</Text>
              </ScrollView>
            </View>
          )}
        </View>
      </View>

      {/* Action buttons */}
      <View style={[styles.actions, { paddingBottom: insets.bottom + 100 }]}>
        {/* Like */}
        <Animated.View style={likeAnimatedStyle}>
          <Pressable
            onPress={handleLike}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.actionButtonPressed,
            ]}
          >
            <GlowIcon
              name={isLiked ? 'heart' : 'heart-outline'}
              size={28}
              color={isLiked ? '#ff4757' : 'rgba(255,255,255,0.7)'}
              isActive={isLiked}
              activeColor="#ff4757"
              glowColor="#ff4757"
            />
            <Text style={styles.actionLabel}>Like</Text>
          </Pressable>
        </Animated.View>

        {/* Save */}
        <Pressable
          onPress={onSave}
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.actionButtonPressed,
          ]}
        >
          <GlowIcon
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={28}
            color={isSaved ? '#ffa502' : 'rgba(255,255,255,0.7)'}
            isActive={isSaved}
            activeColor="#ffa502"
            glowColor="#ffa502"
          />
          <Text style={styles.actionLabel}>Save</Text>
        </Pressable>

        {/* Comment */}
        <Pressable
          onPress={onComment}
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.actionButtonPressed,
          ]}
        >
          <GlowIcon
            name={commentCount > 0 ? 'chatbubble' : 'chatbubble-outline'}
            size={26}
            color={commentCount > 0 ? '#70a1ff' : 'rgba(255,255,255,0.7)'}
            isActive={commentCount > 0}
            activeColor="#70a1ff"
            glowColor="#70a1ff"
          />
          {commentCount > 0 && (
            <Text style={styles.commentCount}>{commentCount}</Text>
          )}
          <Text style={styles.actionLabel}>Comment</Text>
        </Pressable>

        {/* Read Aloud */}
        {onSpeak && (
          <Pressable
            onPress={onSpeak}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.actionButtonPressed,
            ]}
          >
            <GlowIcon
              name={isSpeaking ? 'volume-high' : 'volume-medium-outline'}
              size={28}
              color={isSpeaking ? '#7bed9f' : 'rgba(255,255,255,0.7)'}
              isActive={isSpeaking}
              activeColor="#7bed9f"
              glowColor="#7bed9f"
            />
            <Text style={styles.actionLabel}>{isSpeaking ? 'Stop' : 'Listen'}</Text>
          </Pressable>
        )}

        {/* Share */}
        <Pressable
          onPress={onShare}
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.actionButtonPressed,
          ]}
        >
          <GlowIcon
            name="arrow-redo-outline"
            size={28}
            color="rgba(255,255,255,0.7)"
          />
          <Text style={styles.actionLabel}>Share</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    backgroundColor: '#0a0a0a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'center',
    paddingRight: 60,
  },
  subTopicBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    marginBottom: 32,
  },
  badgeEmoji: {
    fontSize: 16,
  },
  badgeLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  quoteContainer: {
    gap: 24,
  },
  quoteText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  attribution: {
    gap: 4,
  },
  author: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  source: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    fontStyle: 'italic',
  },
  excerptContainer: {
    marginTop: 4,
  },
  excerptDivider: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginBottom: 12,
  },
  excerptScroll: {
    maxHeight: 120,
  },
  excerptText: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.45)',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  actions: {
    position: 'absolute',
    right: 12,
    bottom: 0,
    gap: 18,
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  actionLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '500',
  },
  commentCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: -2,
  },
});
