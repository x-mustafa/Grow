import { BroadInterestInfo, SubTopicInfo } from '../types';

export const interests: BroadInterestInfo[] = [
  {
    id: 'tech',
    label: 'Technology',
    emoji: '💻',
    gradientColors: ['#667eea', '#764ba2'],
    subTopics: [
      { id: 'ai', label: 'Artificial Intelligence', emoji: '🤖', parentInterest: 'tech' },
      { id: 'web-development', label: 'Web Development', emoji: '🌐', parentInterest: 'tech' },
      { id: 'cybersecurity', label: 'Cybersecurity', emoji: '🔒', parentInterest: 'tech' },
      { id: 'data-science', label: 'Data Science', emoji: '📊', parentInterest: 'tech' },
      { id: 'mobile-dev', label: 'Mobile Development', emoji: '📱', parentInterest: 'tech' },
      { id: 'cloud-computing', label: 'Cloud Computing', emoji: '☁️', parentInterest: 'tech' },
    ],
  },
  {
    id: 'business',
    label: 'Business & Leadership',
    emoji: '🏢',
    gradientColors: ['#f093fb', '#f5576c'],
    subTopics: [
      { id: 'management', label: 'Management', emoji: '📋', parentInterest: 'business' },
      { id: 'leadership', label: 'Leadership', emoji: '👑', parentInterest: 'business' },
      { id: 'entrepreneurship', label: 'Entrepreneurship', emoji: '🚀', parentInterest: 'business' },
      { id: 'marketing', label: 'Marketing & Growth', emoji: '📈', parentInterest: 'business' },
      { id: 'finance', label: 'Finance & Investing', emoji: '💰', parentInterest: 'business' },
      { id: 'negotiation', label: 'Negotiation', emoji: '🤝', parentInterest: 'business' },
    ],
  },
  {
    id: 'politics',
    label: 'Politics & Governance',
    emoji: '⚖️',
    gradientColors: ['#4facfe', '#00f2fe'],
    subTopics: [
      { id: 'governance', label: 'Governance', emoji: '🗳️', parentInterest: 'politics' },
      { id: 'diplomacy', label: 'Diplomacy', emoji: '🕊️', parentInterest: 'politics' },
      { id: 'activism', label: 'Activism', emoji: '✊', parentInterest: 'politics' },
      { id: 'public-admin', label: 'Public Administration', emoji: '🏛️', parentInterest: 'politics' },
      { id: 'international-relations', label: 'International Relations', emoji: '🌍', parentInterest: 'politics' },
      { id: 'policy', label: 'Public Policy', emoji: '📜', parentInterest: 'politics' },
    ],
  },
  {
    id: 'science',
    label: 'Science & Philosophy',
    emoji: '🔬',
    gradientColors: ['#43e97b', '#38f9d7'],
    subTopics: [
      { id: 'philosophy', label: 'Philosophy', emoji: '🏛️', parentInterest: 'science' },
      { id: 'psychology', label: 'Psychology', emoji: '🧠', parentInterest: 'science' },
      { id: 'physics', label: 'Physics & Cosmos', emoji: '🌌', parentInterest: 'science' },
      { id: 'biology', label: 'Biology & Life Sciences', emoji: '🧬', parentInterest: 'science' },
      { id: 'critical-thinking', label: 'Critical Thinking', emoji: '💡', parentInterest: 'science' },
      { id: 'ethics', label: 'Ethics & Morality', emoji: '⚖️', parentInterest: 'science' },
    ],
  },
  {
    id: 'creativity',
    label: 'Creativity & Communication',
    emoji: '🎨',
    gradientColors: ['#fa709a', '#fee140'],
    subTopics: [
      { id: 'writing', label: 'Writing & Storytelling', emoji: '✍️', parentInterest: 'creativity' },
      { id: 'public-speaking', label: 'Public Speaking', emoji: '🎤', parentInterest: 'creativity' },
      { id: 'design-thinking', label: 'Design Thinking', emoji: '🎯', parentInterest: 'creativity' },
      { id: 'innovation', label: 'Innovation', emoji: '💡', parentInterest: 'creativity' },
      { id: 'media', label: 'Media & Journalism', emoji: '📰', parentInterest: 'creativity' },
      { id: 'rhetoric', label: 'Rhetoric & Persuasion', emoji: '🗣️', parentInterest: 'creativity' },
    ],
  },
  {
    id: 'personal-growth',
    label: 'Personal Growth',
    emoji: '🌱',
    gradientColors: ['#a18cd1', '#fbc2eb'],
    subTopics: [
      { id: 'productivity', label: 'Productivity', emoji: '⚡', parentInterest: 'personal-growth' },
      { id: 'mindset', label: 'Mindset & Resilience', emoji: '💪', parentInterest: 'personal-growth' },
      { id: 'relationships', label: 'Relationships', emoji: '💝', parentInterest: 'personal-growth' },
      { id: 'health', label: 'Health & Wellness', emoji: '🏃', parentInterest: 'personal-growth' },
      { id: 'learning', label: 'Learning & Education', emoji: '📚', parentInterest: 'personal-growth' },
      { id: 'career', label: 'Career Development', emoji: '🎯', parentInterest: 'personal-growth' },
    ],
  },
];

export const getInterestById = (id: string): BroadInterestInfo | undefined =>
  interests.find((i) => i.id === id);

export const getSubTopicById = (id: string): { subTopic: SubTopicInfo; interest: BroadInterestInfo } | undefined => {
  for (const interest of interests) {
    const subTopic = interest.subTopics.find((s) => s.id === id);
    if (subTopic) return { subTopic, interest };
  }
  return undefined;
};

export const getGradientForSubTopic = (subTopicId: string): [string, string] => {
  const result = getSubTopicById(subTopicId);
  return result?.interest.gradientColors || ['#667eea', '#764ba2'];
};
