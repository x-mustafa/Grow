import { SubTopic } from '../types';

export interface TopicBackground {
  colors: string[];
  start: { x: number; y: number };
  end: { x: number; y: number };
}

// Each sub-topic gets a unique multi-stop gradient scheme
export const topicBackgrounds: Record<SubTopic, TopicBackground> = {
  // Technology - cool blues, electric purples, matrix greens
  'ai': {
    colors: ['#0f0c29', '#302b63', '#24243e', '#0f0c29'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  'web-development': {
    colors: ['#0d1117', '#1a3a5c', '#0ea5e9', '#0d1117'],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'cybersecurity': {
    colors: ['#0a0f0d', '#00ff4120', '#064e3b', '#0a0f0d'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'data-science': {
    colors: ['#0c0a1a', '#3b0764', '#7c3aed', '#0c0a1a'],
    start: { x: 0, y: 0.2 },
    end: { x: 1, y: 0.8 },
  },
  'mobile-dev': {
    colors: ['#0a0a1a', '#1e1b4b', '#4f46e5', '#0a0a1a'],
    start: { x: 0, y: 0 },
    end: { x: 0.6, y: 1 },
  },
  'cloud-computing': {
    colors: ['#0a1628', '#1e3a5f', '#38bdf8', '#0a1628'],
    start: { x: 0.3, y: 0 },
    end: { x: 0.7, y: 1 },
  },

  // Business - warm golds, deep reds, navy
  'management': {
    colors: ['#1a0a0a', '#4a1025', '#7f1d1d', '#1a0a0a'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  'leadership': {
    colors: ['#1a1005', '#78350f', '#d97706', '#1a1005'],
    start: { x: 0, y: 0.2 },
    end: { x: 0.8, y: 1 },
  },
  'entrepreneurship': {
    colors: ['#1a0505', '#991b1b', '#ef4444', '#1a0505'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0.8 },
  },
  'marketing': {
    colors: ['#1a0818', '#831843', '#ec4899', '#1a0818'],
    start: { x: 0, y: 0 },
    end: { x: 0.7, y: 1 },
  },
  'finance': {
    colors: ['#0a1a0a', '#14532d', '#22c55e', '#0a1a0a'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'negotiation': {
    colors: ['#1a0f05', '#713f12', '#eab308', '#1a0f05'],
    start: { x: 0, y: 0.3 },
    end: { x: 1, y: 0.7 },
  },

  // Politics - slate blues, deep teals, patriotic
  'governance': {
    colors: ['#0a0a1a', '#1e3a5f', '#1e40af', '#0a0a1a'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  'diplomacy': {
    colors: ['#0a1a1a', '#134e4a', '#0d9488', '#0a1a1a'],
    start: { x: 0, y: 0.1 },
    end: { x: 0.9, y: 1 },
  },
  'activism': {
    colors: ['#1a050a', '#9f1239', '#f43f5e', '#1a050a'],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'public-admin': {
    colors: ['#0f0f1a', '#312e81', '#6366f1', '#0f0f1a'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'international-relations': {
    colors: ['#0a0f1a', '#0c4a6e', '#0284c7', '#0a0f1a'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0.9 },
  },
  'policy': {
    colors: ['#0a0a14', '#1e1b4b', '#4338ca', '#0a0a14'],
    start: { x: 0, y: 0.2 },
    end: { x: 1, y: 0.8 },
  },

  // Science - cosmic purples, nature greens, neural blues
  'philosophy': {
    colors: ['#0a0510', '#3b0764', '#9333ea', '#0a0510'],
    start: { x: 0, y: 0 },
    end: { x: 0.7, y: 1 },
  },
  'psychology': {
    colors: ['#10050a', '#701a75', '#a855f7', '#10050a'],
    start: { x: 0, y: 0.1 },
    end: { x: 0.9, y: 0.9 },
  },
  'physics': {
    colors: ['#050510', '#1e1b4b', '#6366f1', '#050510'],
    start: { x: 0.1, y: 0 },
    end: { x: 0.9, y: 1 },
  },
  'biology': {
    colors: ['#051a0a', '#064e3b', '#10b981', '#051a0a'],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'critical-thinking': {
    colors: ['#0a0a14', '#1e293b', '#64748b', '#0a0a14'],
    start: { x: 0, y: 0.2 },
    end: { x: 1, y: 0.8 },
  },
  'ethics': {
    colors: ['#0a0f14', '#164e63', '#06b6d4', '#0a0f14'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },

  // Creativity - sunset oranges, artistic magentas, warm pinks
  'writing': {
    colors: ['#1a0a05', '#7c2d12', '#ea580c', '#1a0a05'],
    start: { x: 0, y: 0 },
    end: { x: 0.7, y: 1 },
  },
  'public-speaking': {
    colors: ['#1a0510', '#881337', '#e11d48', '#1a0510'],
    start: { x: 0, y: 0.1 },
    end: { x: 0.9, y: 0.9 },
  },
  'design-thinking': {
    colors: ['#14050a', '#9d174d', '#f472b6', '#14050a'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  'innovation': {
    colors: ['#1a0f05', '#92400e', '#f59e0b', '#1a0f05'],
    start: { x: 0.1, y: 0 },
    end: { x: 0.9, y: 1 },
  },
  'media': {
    colors: ['#0a0510', '#581c87', '#c084fc', '#0a0510'],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'rhetoric': {
    colors: ['#1a0505', '#7f1d1d', '#dc2626', '#1a0505'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },

  // Personal Growth - sunrise golds, calming teals, warm purples
  'productivity': {
    colors: ['#0a1018', '#0e7490', '#22d3ee', '#0a1018'],
    start: { x: 0, y: 0 },
    end: { x: 0.7, y: 1 },
  },
  'mindset': {
    colors: ['#0f0518', '#4c1d95', '#8b5cf6', '#0f0518'],
    start: { x: 0, y: 0.1 },
    end: { x: 0.9, y: 0.9 },
  },
  'relationships': {
    colors: ['#1a0510', '#9d174d', '#ec4899', '#1a0510'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  'health': {
    colors: ['#051a10', '#065f46', '#34d399', '#051a10'],
    start: { x: 0.1, y: 0 },
    end: { x: 0.9, y: 1 },
  },
  'learning': {
    colors: ['#0a0a1a', '#1e3a8a', '#3b82f6', '#0a0a1a'],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 1 },
  },
  'career': {
    colors: ['#1a0f05', '#78350f', '#f97316', '#1a0f05'],
    start: { x: 0.2, y: 0 },
    end: { x: 0.8, y: 1 },
  },
};

export function getBackgroundForTopic(subTopic: SubTopic): TopicBackground {
  return topicBackgrounds[subTopic] || topicBackgrounds['ai'];
}
