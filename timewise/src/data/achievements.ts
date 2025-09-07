import { Achievement } from '../types';

export const achievements: Achievement[] = [
  {
    id: 'first-activity',
    title: 'Getting Started',
    description: 'Complete your first micro-activity',
    icon: 'Play',
    condition: (progress) => progress.totalActivities >= 1,
    unlocked: false
  },
  {
    id: 'streak-3',
    title: 'Building Momentum',
    description: 'Maintain a 3-day activity streak',
    icon: 'Flame',
    condition: (progress) => progress.currentStreak >= 3,
    unlocked: false
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Complete activities for 7 days in a row',
    icon: 'Award',
    condition: (progress) => progress.currentStreak >= 7,
    unlocked: false
  },
  {
    id: 'streak-30',
    title: 'Habit Master',
    description: 'Achieve a 30-day activity streak',
    icon: 'Crown',
    condition: (progress) => progress.currentStreak >= 30,
    unlocked: false
  },
  {
    id: 'explorer',
    title: 'Activity Explorer',
    description: 'Try activities from all 6 categories',
    icon: 'Compass',
    condition: (progress) => Object.keys(progress.categoriesCompleted).length >= 6,
    unlocked: false
  },
  {
    id: 'productive-10',
    title: 'Productivity Enthusiast',
    description: 'Complete 10 total activities',
    icon: 'Target',
    condition: (progress) => progress.totalActivities >= 10,
    unlocked: false
  },
  {
    id: 'productive-50',
    title: 'Micro-Master',
    description: 'Complete 50 total activities',
    icon: 'Star',
    condition: (progress) => progress.totalActivities >= 50,
    unlocked: false
  },
  {
    id: 'creative-specialist',
    title: 'Creative Spirit',
    description: 'Complete 10 creative activities',
    icon: 'Palette',
    condition: (progress) => (progress.categoriesCompleted.creative || 0) >= 10,
    unlocked: false
  },
  {
    id: 'skill-specialist',
    title: 'Skill Builder',
    description: 'Complete 10 skill-building activities',
    icon: 'BookOpen',
    condition: (progress) => (progress.categoriesCompleted['skill-building'] || 0) >= 10,
    unlocked: false
  },
  {
    id: 'wellness-specialist',
    title: 'Wellness Warrior',
    description: 'Complete 10 physical activities',
    icon: 'Activity',
    condition: (progress) => (progress.categoriesCompleted.physical || 0) >= 10,
    unlocked: false
  }
];