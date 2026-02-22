import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Quote } from '../types';
import { getSubTopicById } from '../data/categories';
import { getBackgroundForTopic } from '../data/backgrounds';

interface ShareableCardProps {
  quote: Quote;
}

const ShareableCard = forwardRef<View, ShareableCardProps>(({ quote }, ref) => {
  const result = getSubTopicById(quote.subTopic);
  const background = getBackgroundForTopic(quote.subTopic);

  return (
    <View ref={ref} style={styles.container} collapsable={false}>
      {/* Multi-layer abstract background */}
      {background.layers.map((layer, i) => (
        <LinearGradient
          key={i}
          colors={layer.colors as [string, string, ...string[]]}
          start={layer.start}
          end={layer.end}
          style={StyleSheet.absoluteFill}
        />
      ))}
      <LinearGradient
        colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.4)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>G</Text>
        </View>
        <Text style={styles.logoName}>Grow</Text>
      </View>

      {/* Quote */}
      <View style={styles.quoteSection}>
        {result && (
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>{result.subTopic.emoji}</Text>
            <Text style={styles.badgeLabel}>{result.subTopic.label}</Text>
          </View>
        )}
        <Text style={styles.quoteText}>"{quote.text}"</Text>
        <Text style={styles.author}>— {quote.author}</Text>
        {quote.source && (
          <Text style={styles.source}>{quote.source}</Text>
        )}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.tagline}>Feed your mind with wisdom</Text>
      </View>
    </View>
  );
});

ShareableCard.displayName = 'ShareableCard';

export default ShareableCard;

const styles = StyleSheet.create({
  container: {
    width: 360,
    height: 640,
    backgroundColor: '#0a0a0a',
    justifyContent: 'space-between',
    padding: 32,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },
  logoName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  quoteSection: {
    gap: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  badgeEmoji: {
    fontSize: 14,
  },
  badgeLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  quoteText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 34,
  },
  author: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  source: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    fontStyle: 'italic',
  },
  footer: {
    alignItems: 'center',
  },
  tagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.4)',
    fontWeight: '500',
  },
});
