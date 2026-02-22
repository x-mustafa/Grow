import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What drives you most?',
    options: [
      {
        id: 'q1a',
        label: 'Understanding how things work',
        scores: { analytical: 3, curious: 2 },
      },
      {
        id: 'q1b',
        label: 'Making an impact on the world',
        scores: { ambitious: 3, empathetic: 1 },
      },
      {
        id: 'q1c',
        label: 'Expressing ideas and creating',
        scores: { creative: 3, curious: 1 },
      },
      {
        id: 'q1d',
        label: 'Building wealth and freedom',
        scores: { pragmatic: 3, ambitious: 1 },
      },
    ],
  },
  {
    id: 'q2',
    question: 'In a team, you naturally...',
    options: [
      {
        id: 'q2a',
        label: 'Take charge and set direction',
        scores: { ambitious: 3, pragmatic: 1 },
      },
      {
        id: 'q2b',
        label: 'Analyze the problem deeply',
        scores: { analytical: 3, curious: 1 },
      },
      {
        id: 'q2c',
        label: 'Connect with people and mediate',
        scores: { empathetic: 3, creative: 1 },
      },
      {
        id: 'q2d',
        label: 'Come up with creative solutions',
        scores: { creative: 3, analytical: 1 },
      },
    ],
  },
  {
    id: 'q3',
    question: 'Your ideal weekend involves...',
    options: [
      {
        id: 'q3a',
        label: 'Reading or learning something new',
        scores: { curious: 3, analytical: 1 },
      },
      {
        id: 'q3b',
        label: 'Working on a side project or business',
        scores: { pragmatic: 3, ambitious: 1 },
      },
      {
        id: 'q3c',
        label: 'Meaningful conversations with friends',
        scores: { empathetic: 3, curious: 1 },
      },
      {
        id: 'q3d',
        label: 'Creating something: writing, art, music',
        scores: { creative: 3, empathetic: 1 },
      },
    ],
  },
  {
    id: 'q4',
    question: 'Which quote resonates most?',
    options: [
      {
        id: 'q4a',
        label: '"Knowledge is power"',
        scores: { analytical: 2, curious: 2 },
      },
      {
        id: 'q4b',
        label: '"Fortune favors the bold"',
        scores: { ambitious: 2, pragmatic: 2 },
      },
      {
        id: 'q4c',
        label: '"The pen is mightier than the sword"',
        scores: { creative: 2, empathetic: 2 },
      },
      {
        id: 'q4d',
        label: '"Be the change you wish to see"',
        scores: { empathetic: 2, ambitious: 2 },
      },
    ],
  },
  {
    id: 'q5',
    question: 'When making decisions, you rely on...',
    options: [
      {
        id: 'q5a',
        label: 'Data and evidence',
        scores: { analytical: 3, pragmatic: 1 },
      },
      {
        id: 'q5b',
        label: 'Gut feeling and intuition',
        scores: { creative: 3, empathetic: 1 },
      },
      {
        id: 'q5c',
        label: 'How it affects others',
        scores: { empathetic: 3, curious: 1 },
      },
      {
        id: 'q5d',
        label: 'What gets results fastest',
        scores: { pragmatic: 3, ambitious: 1 },
      },
    ],
  },
  {
    id: 'q6',
    question: 'What kind of content excites you?',
    options: [
      {
        id: 'q6a',
        label: 'Deep technical breakdowns',
        scores: { analytical: 3, curious: 2 },
      },
      {
        id: 'q6b',
        label: 'Stories of people who changed the world',
        scores: { ambitious: 2, empathetic: 2 },
      },
      {
        id: 'q6c',
        label: 'Creative ideas and design inspiration',
        scores: { creative: 3, curious: 1 },
      },
      {
        id: 'q6d',
        label: 'Strategies for success and wealth',
        scores: { pragmatic: 3, ambitious: 1 },
      },
    ],
  },
];
