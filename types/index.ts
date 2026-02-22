// Broad Interests (Level 1)
export type BroadInterest =
  | 'tech'
  | 'business'
  | 'politics'
  | 'science'
  | 'creativity'
  | 'personal-growth';

// Sub-Topics (Level 2)
export type TechSubTopic = 'ai' | 'web-development' | 'cybersecurity' | 'data-science' | 'mobile-dev' | 'cloud-computing';
export type BusinessSubTopic = 'management' | 'leadership' | 'entrepreneurship' | 'marketing' | 'finance' | 'negotiation';
export type PoliticsSubTopic = 'governance' | 'diplomacy' | 'activism' | 'public-admin' | 'international-relations' | 'policy';
export type ScienceSubTopic = 'philosophy' | 'psychology' | 'physics' | 'biology' | 'critical-thinking' | 'ethics';
export type CreativitySubTopic = 'writing' | 'public-speaking' | 'design-thinking' | 'innovation' | 'media' | 'rhetoric';
export type GrowthSubTopic = 'productivity' | 'mindset' | 'relationships' | 'health' | 'learning' | 'career';

export type SubTopic =
  | TechSubTopic
  | BusinessSubTopic
  | PoliticsSubTopic
  | ScienceSubTopic
  | CreativitySubTopic
  | GrowthSubTopic;

export interface SubTopicInfo {
  id: SubTopic;
  label: string;
  emoji: string;
  parentInterest: BroadInterest;
}

export interface BroadInterestInfo {
  id: BroadInterest;
  label: string;
  emoji: string;
  gradientColors: [string, string];
  subTopics: SubTopicInfo[];
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  source?: string;
  excerpt: string;
  subTopic: SubTopic;
}

export interface LocalComment {
  id: string;
  quoteId: string;
  text: string;
  timestamp: number;
}

// Personality Quiz
export type PersonalityDimension =
  | 'analytical'
  | 'creative'
  | 'ambitious'
  | 'empathetic'
  | 'pragmatic'
  | 'curious';

export interface QuizOption {
  id: string;
  label: string;
  scores: Partial<Record<PersonalityDimension, number>>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface QuizResults {
  scores: Record<PersonalityDimension, number>;
  completedAt: number;
}

export interface UserPreferences {
  hasCompletedOnboarding: boolean;
  selectedInterests: BroadInterest[];
  selectedSubTopics: SubTopic[];
  savedQuotes: string[];
  likedQuotes: string[];
  comments: LocalComment[];
  engagement: Record<string, number>;
  quizResults?: QuizResults;
}
