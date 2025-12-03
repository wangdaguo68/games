import { Category, WordItem } from './types';

export const CATEGORIES: Category[] = [
  { id: 'animals', name: '动物朋友', icon: '🐼', color: 'bg-orange-100 text-orange-600 border-orange-300' },
  { id: 'fruits', name: '美味水果', icon: '🍎', color: 'bg-red-100 text-red-600 border-red-300' },
  { id: 'nature', name: '大自然', icon: '🌳', color: 'bg-green-100 text-green-600 border-green-300' },
  { id: 'daily', name: '日常生活', icon: '🏠', color: 'bg-blue-100 text-blue-600 border-blue-300' },
];

// Fallback data in case API fails or for initial load
export const INITIAL_WORDS: WordItem[] = [
  {
    character: '猫',
    pinyin: 'māo',
    english: 'Cat',
    sentence: '小猫喜欢吃鱼。',
    category: 'animals',
    imageUrl: 'https://picsum.photos/400/400?random=1'
  },
  {
    character: '狗',
    pinyin: 'gǒu',
    english: 'Dog',
    sentence: '小狗汪汪叫。',
    category: 'animals',
    imageUrl: 'https://picsum.photos/400/400?random=2'
  },
  {
    character: '鸟',
    pinyin: 'niǎo',
    english: 'Bird',
    sentence: '小鸟在天上飞。',
    category: 'animals',
    imageUrl: 'https://picsum.photos/400/400?random=3'
  }
];