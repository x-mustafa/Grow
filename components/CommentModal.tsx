import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LocalComment } from '../types';
import GlowIcon from './GlowIcon';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CommentModalProps {
  visible: boolean;
  comments: LocalComment[];
  onClose: () => void;
  onSubmit: (text: string) => void;
  onDelete: (commentId: string) => void;
}

function formatTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function CommentModal({
  visible,
  comments,
  onClose,
  onSubmit,
  onDelete,
}: CommentModalProps) {
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText('');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={[styles.container, { paddingBottom: insets.bottom || 16 }]}>
          {/* Drag indicator */}
          <View style={styles.dragIndicator} />

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Comments</Text>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <GlowIcon name="close" size={18} color="#aaa" />
            </Pressable>
          </View>

          {/* Comments list */}
          {comments.length === 0 ? (
            <View style={styles.emptyState}>
              <GlowIcon name="chatbubble-outline" size={48} color="#444" />
              <Text style={styles.emptyTitle}>No comments yet</Text>
              <Text style={styles.emptySubtitle}>
                Be the first to share your thoughts
              </Text>
            </View>
          ) : (
            <FlatList
              data={comments}
              keyExtractor={(item) => item.id}
              style={styles.list}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.commentItem}>
                  <View style={styles.commentContent}>
                    <Text style={styles.commentText}>{item.text}</Text>
                    <Text style={styles.commentTime}>
                      {formatTimeAgo(item.timestamp)}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => onDelete(item.id)}
                    style={({ pressed }) => [
                      styles.deleteButton,
                      pressed && { opacity: 0.5 },
                    ]}
                  >
                    <GlowIcon name="close" size={12} color="#888" />
                  </Pressable>
                </View>
              )}
            />
          )}

          {/* Input */}
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={text}
              onChangeText={setText}
              placeholder="Add a comment..."
              placeholderTextColor="#666"
              multiline
              maxLength={500}
            />
            <Pressable
              onPress={handleSubmit}
              disabled={!text.trim()}
              style={({ pressed }) => [
                styles.postButton,
                !text.trim() && styles.postButtonDisabled,
                pressed && text.trim() ? { opacity: 0.7 } : undefined,
              ]}
            >
              <Text
                style={[
                  styles.postText,
                  !text.trim() && styles.postTextDisabled,
                ]}
              >
                Post
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  keyboardView: {
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.6,
    paddingHorizontal: 16,
  },
  dragIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#444',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#888',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
    gap: 12,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#252525',
    borderRadius: 12,
    padding: 14,
  },
  commentContent: {
    flex: 1,
    gap: 4,
  },
  commentText: {
    fontSize: 15,
    color: '#fff',
    lineHeight: 21,
  },
  commentTime: {
    fontSize: 12,
    color: '#666',
  },
  deleteButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  input: {
    flex: 1,
    backgroundColor: '#252525',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#fff',
    maxHeight: 80,
  },
  postButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  postButtonDisabled: {
    opacity: 0.4,
  },
  postText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#667eea',
  },
  postTextDisabled: {
    color: '#666',
  },
});
