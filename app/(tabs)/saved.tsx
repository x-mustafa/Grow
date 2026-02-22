import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useUserPreferences } from '../../hooks/useUserPreferences';
import { getQuoteById } from '../../data/quotes';
import { getSubTopicById } from '../../data/categories';
import { Quote } from '../../types';
import GlowIcon from '../../components/GlowIcon';

export default function Saved() {
  const insets = useSafeAreaInsets();
  const { preferences, toggleSaved } = useUserPreferences();

  const savedQuotes = (preferences?.savedQuotes || [])
    .map((id) => getQuoteById(id))
    .filter(Boolean) as Quote[];

  const handleRemove = async (quoteId: string) => {
    await toggleSaved(quoteId);
  };

  const renderItem = ({ item }: { item: Quote }) => {
    const result = getSubTopicById(item.subTopic);
    const gradientColors = result?.interest.gradientColors || ['#667eea', '#764ba2'];
    return (
      <Pressable style={styles.card}>
        <LinearGradient
          colors={[gradientColors[0] + '30', '#1a1a1a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardGradient}
        >
          <View style={styles.cardHeader}>
            <View style={styles.topicBadge}>
              <Text style={styles.topicEmoji}>{result?.subTopic.emoji}</Text>
              <Text style={styles.topicLabel}>{result?.subTopic.label}</Text>
            </View>
            <Pressable
              onPress={() => handleRemove(item.id)}
              style={styles.removeButton}
            >
              <GlowIcon name="close" size={14} color="#888" />
            </Pressable>
          </View>
          <Text style={styles.quoteText} numberOfLines={4}>
            "{item.text}"
          </Text>
          <Text style={styles.author}>— {item.author}</Text>
        </LinearGradient>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved</Text>
        <Text style={styles.subtitle}>
          {savedQuotes.length} {savedQuotes.length === 1 ? 'quote' : 'quotes'}
        </Text>
      </View>

      {savedQuotes.length === 0 ? (
        <View style={styles.emptyState}>
          <GlowIcon name="bookmark-outline" size={64} color="#444" />
          <Text style={styles.emptyTitle}>No saved quotes yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the bookmark on quotes you love to save them here
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedQuotes}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 12,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  topicBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  topicEmoji: {
    fontSize: 12,
  },
  topicLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 12,
  },
  author: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});
