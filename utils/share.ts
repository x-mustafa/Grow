import { Share, Platform } from 'react-native';
import { Quote } from '../types';

export const shareQuote = async (quote: Quote): Promise<void> => {
  const text = `"${quote.text}"\n\n— ${quote.author}${quote.source ? ` (${quote.source})` : ''}\n\nShared via Grow`;

  await Share.share(
    Platform.OS === 'ios'
      ? { message: text }
      : { message: text, title: 'Grow - Wisdom Quote' }
  );
};
