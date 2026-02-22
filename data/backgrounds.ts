import { SubTopic } from '../types';

export interface GradientLayer {
  colors: string[];
  start: { x: number; y: number };
  end: { x: number; y: number };
}

export interface TopicBackground {
  layers: GradientLayer[];
}

// Each sub-topic gets 4-6 overlapping gradient layers
// creating rich, creative, abstract compositions
export const topicBackgrounds: Record<SubTopic, TopicBackground> = {

  // ═══════════════════════════════════════
  // TECHNOLOGY
  // ═══════════════════════════════════════

  'ai': {
    layers: [
      { colors: ['#0a0014', '#0f0c29', '#0a0014'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#6c5ce770', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 1, y: 0.7 } },
      { colors: ['#00d2ff30', 'transparent', 'transparent'], start: { x: 0.8, y: 0 }, end: { x: 0.2, y: 0.6 } },
      { colors: ['transparent', '#a855f740', 'transparent'], start: { x: 0, y: 0.8 }, end: { x: 0.6, y: 0.2 } },
      { colors: ['#302b6350', 'transparent', '#24243e40'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'web-development': {
    layers: [
      { colors: ['#0d1117', '#0a1628', '#0d1117'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#0ea5e960', 'transparent'], start: { x: 0.9, y: 0.1 }, end: { x: 0.1, y: 0.9 } },
      { colors: ['#3b82f630', 'transparent', 'transparent'], start: { x: 0, y: 0 }, end: { x: 0.5, y: 0.4 } },
      { colors: ['transparent', 'transparent', '#06b6d440'], start: { x: 0.3, y: 0.6 }, end: { x: 0.7, y: 1 } },
      { colors: ['#1e3a5f50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
    ],
  },
  'cybersecurity': {
    layers: [
      { colors: ['#020d08', '#0a1a10', '#020d08'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['#00ff4125', 'transparent', '#00ff4115'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#10b98140', 'transparent'], start: { x: 0.8, y: 0.2 }, end: { x: 0.2, y: 0.8 } },
      { colors: ['#064e3b60', 'transparent', 'transparent'], start: { x: 0, y: 0.6 }, end: { x: 0.5, y: 0 } },
      { colors: ['transparent', '#22c55e20', 'transparent', '#34d39918'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'data-science': {
    layers: [
      { colors: ['#0c0a1a', '#120e24', '#0c0a1a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#7c3aed55', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#a855f730', 'transparent', 'transparent'], start: { x: 0.9, y: 0.1 }, end: { x: 0.3, y: 0.7 } },
      { colors: ['transparent', '#3b076450', 'transparent'], start: { x: 0, y: 0.4 }, end: { x: 1, y: 0.6 } },
      { colors: ['transparent', 'transparent', '#c084fc20'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'mobile-dev': {
    layers: [
      { colors: ['#07071a', '#0c0c24', '#07071a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#4f46e560', 'transparent'], start: { x: 0.1, y: 0.1 }, end: { x: 0.9, y: 0.9 } },
      { colors: ['#818cf830', 'transparent', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 0.5 } },
      { colors: ['transparent', '#6366f140', 'transparent'], start: { x: 0, y: 0.7 }, end: { x: 1, y: 0.3 } },
      { colors: ['#1e1b4b60', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 0.6 } },
    ],
  },
  'cloud-computing': {
    layers: [
      { colors: ['#060e1a', '#0a1628', '#060e1a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#38bdf850', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#0284c730', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
      { colors: ['transparent', '#0ea5e935', 'transparent'], start: { x: 1, y: 0.5 }, end: { x: 0, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#7dd3fc20'], start: { x: 0.5, y: 0.3 }, end: { x: 0.5, y: 1 } },
    ],
  },

  // ═══════════════════════════════════════
  // BUSINESS & LEADERSHIP
  // ═══════════════════════════════════════

  'management': {
    layers: [
      { colors: ['#120508', '#1a0a0a', '#120508'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#7f1d1d55', 'transparent'], start: { x: 0.8, y: 0 }, end: { x: 0.2, y: 1 } },
      { colors: ['#dc262630', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.6, y: 0.7 } },
      { colors: ['transparent', '#4a102540', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
      { colors: ['transparent', 'transparent', '#f4393920'], start: { x: 0.2, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
    ],
  },
  'leadership': {
    layers: [
      { colors: ['#110c02', '#1a1005', '#110c02'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#d9770660', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#f59e0b30', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.7, y: 0.8 } },
      { colors: ['transparent', '#78350f50', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#fbbf2420'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'entrepreneurship': {
    layers: [
      { colors: ['#100303', '#1a0505', '#100303'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#ef444460', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#f9737330', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#991b1b50', 'transparent'], start: { x: 0, y: 0.6 }, end: { x: 1, y: 0.4 } },
      { colors: ['#dc262620', 'transparent', '#b9181818'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'marketing': {
    layers: [
      { colors: ['#10040e', '#1a0818', '#10040e'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#ec489960', 'transparent'], start: { x: 0.8, y: 0.1 }, end: { x: 0.2, y: 0.9 } },
      { colors: ['#f472b630', 'transparent', 'transparent'], start: { x: 0, y: 0 }, end: { x: 0.5, y: 0.5 } },
      { colors: ['transparent', '#83184340', 'transparent'], start: { x: 0.3, y: 0.7 }, end: { x: 0.7, y: 0.3 } },
      { colors: ['transparent', 'transparent', '#fb7ead25'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'finance': {
    layers: [
      { colors: ['#040e05', '#0a1a0a', '#040e05'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#22c55e55', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#10b98130', 'transparent', 'transparent'], start: { x: 0.9, y: 0.3 }, end: { x: 0.1, y: 0.7 } },
      { colors: ['transparent', '#14532d50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#4ade8020'], start: { x: 0.5, y: 0.2 }, end: { x: 0.5, y: 0.8 } },
    ],
  },
  'negotiation': {
    layers: [
      { colors: ['#100a02', '#1a0f05', '#100a02'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#eab30860', 'transparent'], start: { x: 0.7, y: 0.1 }, end: { x: 0.3, y: 0.9 } },
      { colors: ['#fbbf2430', 'transparent', 'transparent'], start: { x: 0, y: 0 }, end: { x: 0.6, y: 0.5 } },
      { colors: ['transparent', '#713f1250', 'transparent'], start: { x: 0.9, y: 0.6 }, end: { x: 0.1, y: 0.4 } },
      { colors: ['transparent', 'transparent', '#facc1520'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },

  // ═══════════════════════════════════════
  // POLITICS & GOVERNANCE
  // ═══════════════════════════════════════

  'governance': {
    layers: [
      { colors: ['#05051a', '#0a0a1a', '#05051a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#1e40af60', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#3b82f630', 'transparent', 'transparent'], start: { x: 0.8, y: 0.2 }, end: { x: 0.2, y: 0.8 } },
      { colors: ['transparent', '#1e3a5f50', 'transparent'], start: { x: 0, y: 0.4 }, end: { x: 1, y: 0.6 } },
      { colors: ['transparent', 'transparent', '#60a5fa20'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'diplomacy': {
    layers: [
      { colors: ['#040f0f', '#0a1a1a', '#040f0f'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#0d948855', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#14b8a630', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.8, y: 0.7 } },
      { colors: ['transparent', '#134e4a50', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#2dd4bf20'], start: { x: 0.3, y: 0.3 }, end: { x: 0.7, y: 0.7 } },
    ],
  },
  'activism': {
    layers: [
      { colors: ['#100307', '#1a050a', '#100307'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#f43f5e60', 'transparent'], start: { x: 0.8, y: 0 }, end: { x: 0.2, y: 1 } },
      { colors: ['#fb718530', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.7, y: 0.8 } },
      { colors: ['transparent', '#9f123945', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
      { colors: ['#e11d4820', 'transparent', 'transparent', '#be123c15'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
    ],
  },
  'public-admin': {
    layers: [
      { colors: ['#08081a', '#0f0f1a', '#08081a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#6366f155', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#818cf830', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#312e8150', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#a5b4fc20'], start: { x: 0.5, y: 0.3 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'international-relations': {
    layers: [
      { colors: ['#04080f', '#0a0f1a', '#04080f'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#0284c755', 'transparent'], start: { x: 0.7, y: 0.1 }, end: { x: 0.3, y: 0.9 } },
      { colors: ['#0ea5e930', 'transparent', 'transparent'], start: { x: 0, y: 0 }, end: { x: 0.6, y: 0.6 } },
      { colors: ['transparent', '#0c4a6e50', 'transparent'], start: { x: 0.9, y: 0.6 }, end: { x: 0.1, y: 0.4 } },
      { colors: ['transparent', 'transparent', '#38bdf820'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'policy': {
    layers: [
      { colors: ['#060612', '#0a0a14', '#060612'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#4338ca55', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#6366f130', 'transparent', 'transparent'], start: { x: 0.8, y: 0.3 }, end: { x: 0.2, y: 0.7 } },
      { colors: ['transparent', '#1e1b4b50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['#7c3aed20', 'transparent', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 0.5 } },
    ],
  },

  // ═══════════════════════════════════════
  // SCIENCE & PHILOSOPHY
  // ═══════════════════════════════════════

  'philosophy': {
    layers: [
      { colors: ['#08030e', '#0a0510', '#08030e'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#9333ea60', 'transparent'], start: { x: 0.8, y: 0 }, end: { x: 0.2, y: 1 } },
      { colors: ['#a855f730', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.7, y: 0.7 } },
      { colors: ['transparent', '#581c8745', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
      { colors: ['transparent', 'transparent', '#c084fc25'], start: { x: 0.2, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
      { colors: ['#6d28d930', 'transparent', 'transparent', '#7e22ce15'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
    ],
  },
  'psychology': {
    layers: [
      { colors: ['#0a030a', '#10050a', '#0a030a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#a855f760', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#c084fc30', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#701a7545', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#d946ef20'], start: { x: 0.5, y: 0.3 }, end: { x: 0.5, y: 0.9 } },
    ],
  },
  'physics': {
    layers: [
      { colors: ['#030310', '#050510', '#030310'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#6366f160', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#818cf830', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.8, y: 0.6 } },
      { colors: ['transparent', '#312e8150', 'transparent'], start: { x: 0.9, y: 0.6 }, end: { x: 0.1, y: 0.4 } },
      { colors: ['#a5b4fc15', 'transparent', '#4f46e515', 'transparent'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', 'transparent', '#93c5fd20'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'biology': {
    layers: [
      { colors: ['#020e05', '#051a0a', '#020e05'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#10b98160', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#34d39930', 'transparent', 'transparent'], start: { x: 0.8, y: 0.2 }, end: { x: 0.2, y: 0.8 } },
      { colors: ['transparent', '#064e3b50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', '#6ee7b720', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 0.7 } },
    ],
  },
  'critical-thinking': {
    layers: [
      { colors: ['#060610', '#0a0a14', '#060610'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#64748b50', 'transparent'], start: { x: 0.7, y: 0.1 }, end: { x: 0.3, y: 0.9 } },
      { colors: ['#94a3b830', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.7, y: 0.7 } },
      { colors: ['transparent', '#1e293b50', 'transparent'], start: { x: 0.8, y: 0.5 }, end: { x: 0.2, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#cbd5e120'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'ethics': {
    layers: [
      { colors: ['#04090e', '#0a0f14', '#04090e'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#06b6d455', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#22d3ee30', 'transparent', 'transparent'], start: { x: 0.9, y: 0.3 }, end: { x: 0.1, y: 0.7 } },
      { colors: ['transparent', '#164e6350', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#67e8f920'], start: { x: 0.5, y: 0.2 }, end: { x: 0.5, y: 0.8 } },
    ],
  },

  // ═══════════════════════════════════════
  // CREATIVITY & COMMUNICATION
  // ═══════════════════════════════════════

  'writing': {
    layers: [
      { colors: ['#0e0602', '#1a0a05', '#0e0602'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#ea580c60', 'transparent'], start: { x: 0.8, y: 0 }, end: { x: 0.2, y: 1 } },
      { colors: ['#f9731330', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.7, y: 0.6 } },
      { colors: ['transparent', '#7c2d1250', 'transparent'], start: { x: 0.9, y: 0.6 }, end: { x: 0.1, y: 0.4 } },
      { colors: ['transparent', 'transparent', '#fb923c25'], start: { x: 0.3, y: 0.3 }, end: { x: 0.7, y: 0.7 } },
      { colors: ['#c2410c20', 'transparent', '#9a341215'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
    ],
  },
  'public-speaking': {
    layers: [
      { colors: ['#0e030a', '#1a0510', '#0e030a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#e11d4860', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#fb718530', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#88133750', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#fda4af20'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'design-thinking': {
    layers: [
      { colors: ['#0a0308', '#14050a', '#0a0308'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#f472b660', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#ec489930', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.8, y: 0.7 } },
      { colors: ['transparent', '#9d174d50', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#f9a8d425'], start: { x: 0.2, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
      { colors: ['#be185d20', 'transparent', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 0.4 } },
    ],
  },
  'innovation': {
    layers: [
      { colors: ['#0e0a02', '#1a0f05', '#0e0a02'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#f59e0b60', 'transparent'], start: { x: 0.8, y: 0.1 }, end: { x: 0.2, y: 0.9 } },
      { colors: ['#fbbf2430', 'transparent', 'transparent'], start: { x: 0, y: 0 }, end: { x: 0.6, y: 0.5 } },
      { colors: ['transparent', '#92400e50', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
      { colors: ['transparent', 'transparent', '#fcd34d20'], start: { x: 0.3, y: 0.3 }, end: { x: 0.7, y: 0.9 } },
    ],
  },
  'media': {
    layers: [
      { colors: ['#060310', '#0a0510', '#060310'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#c084fc60', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#a855f730', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#581c8750', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#d8b4fe25'], start: { x: 0.5, y: 0.2 }, end: { x: 0.5, y: 0.8 } },
    ],
  },
  'rhetoric': {
    layers: [
      { colors: ['#0e0303', '#1a0505', '#0e0303'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#dc262660', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#ef444430', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
      { colors: ['transparent', '#7f1d1d50', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#fca5a520'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },

  // ═══════════════════════════════════════
  // PERSONAL GROWTH
  // ═══════════════════════════════════════

  'productivity': {
    layers: [
      { colors: ['#040a0e', '#0a1018', '#040a0e'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#22d3ee55', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#06b6d430', 'transparent', 'transparent'], start: { x: 0.8, y: 0.2 }, end: { x: 0.2, y: 0.8 } },
      { colors: ['transparent', '#0e749050', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#67e8f920'], start: { x: 0.5, y: 0.3 }, end: { x: 0.5, y: 0.9 } },
    ],
  },
  'mindset': {
    layers: [
      { colors: ['#08030e', '#0f0518', '#08030e'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#8b5cf660', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#a78bfa30', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.7, y: 0.7 } },
      { colors: ['transparent', '#4c1d9550', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#c4b5fd25'], start: { x: 0.2, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
      { colors: ['#7c3aed20', 'transparent', 'transparent'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 0.5 } },
    ],
  },
  'relationships': {
    layers: [
      { colors: ['#0e0308', '#1a0510', '#0e0308'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#ec489960', 'transparent'], start: { x: 0.3, y: 0 }, end: { x: 0.7, y: 1 } },
      { colors: ['#f472b630', 'transparent', 'transparent'], start: { x: 0.9, y: 0.3 }, end: { x: 0.1, y: 0.7 } },
      { colors: ['transparent', '#9d174d50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#f9a8d425'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'health': {
    layers: [
      { colors: ['#020e08', '#051a10', '#020e08'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#34d39960', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#6ee7b730', 'transparent', 'transparent'], start: { x: 0, y: 0.2 }, end: { x: 0.8, y: 0.6 } },
      { colors: ['transparent', '#065f4650', 'transparent'], start: { x: 0.9, y: 0.6 }, end: { x: 0.1, y: 0.4 } },
      { colors: ['transparent', 'transparent', '#a7f3d020'], start: { x: 0.5, y: 0.3 }, end: { x: 0.5, y: 0.9 } },
    ],
  },
  'learning': {
    layers: [
      { colors: ['#05051a', '#0a0a1a', '#05051a'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#3b82f660', 'transparent'], start: { x: 0.2, y: 0 }, end: { x: 0.8, y: 1 } },
      { colors: ['#60a5fa30', 'transparent', 'transparent'], start: { x: 0.9, y: 0.2 }, end: { x: 0.1, y: 0.8 } },
      { colors: ['transparent', '#1e3a8a50', 'transparent'], start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#93c5fd20'], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    ],
  },
  'career': {
    layers: [
      { colors: ['#0e0802', '#1a0f05', '#0e0802'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
      { colors: ['transparent', '#f9731660', 'transparent'], start: { x: 0.7, y: 0 }, end: { x: 0.3, y: 1 } },
      { colors: ['#fb923c30', 'transparent', 'transparent'], start: { x: 0, y: 0.3 }, end: { x: 0.8, y: 0.7 } },
      { colors: ['transparent', '#78350f50', 'transparent'], start: { x: 0.9, y: 0.5 }, end: { x: 0.1, y: 0.5 } },
      { colors: ['transparent', 'transparent', '#fdba7425'], start: { x: 0.2, y: 0.2 }, end: { x: 0.8, y: 0.8 } },
    ],
  },
};

export function getBackgroundForTopic(subTopic: SubTopic): TopicBackground {
  return topicBackgrounds[subTopic] || topicBackgrounds['ai'];
}
