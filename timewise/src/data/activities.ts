import { Activity, ActivityCategory } from '../types';

export const activities: Activity[] = [
  // Skill Building
  {
    id: 'vocab-builder',
    title: 'Vocabulary Builder',
    description: 'Learn 3 new words and their usage',
    category: 'skill-building',
    duration: 5,
    difficulty: 2,
    requirements: {
      minMood: 2,
      minEnergy: 2,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone', 'with-others']
    },
    icon: 'Book',
    content: {
      type: 'interactive',
      exercises: [
        {
          id: 'vocab-1',
          instruction: 'What does "serendipity" mean?',
          type: 'multiple-choice',
          options: ['Pleasant surprise', 'Planned meeting', 'Unfortunate event', 'Daily routine']
        }
      ]
    }
  },
  {
    id: 'code-concept',
    title: 'Programming Concept',
    description: 'Quick dive into a coding principle',
    category: 'skill-building',
    duration: 8,
    difficulty: 3,
    requirements: {
      minMood: 3,
      minEnergy: 3,
      noiseLevel: ['quiet'],
      socialContext: ['alone']
    },
    icon: 'Code',
    content: {
      type: 'text',
      steps: [
        'Understand the concept of recursion',
        'See how functions can call themselves',
        'Practice with a simple example'
      ]
    }
  },
  // Creative
  {
    id: 'story-starter',
    title: 'Story Starter',
    description: 'Begin a creative writing piece',
    category: 'creative',
    duration: 10,
    difficulty: 2,
    requirements: {
      minMood: 3,
      minEnergy: 2,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone']
    },
    icon: 'PenTool',
    content: {
      type: 'text',
      prompts: [
        'Write about a character who finds a mysterious key',
        'Describe a world where colors have sounds',
        'Start a story with: "The last person on Earth sat alone in a room. There was a knock on the door."'
      ]
    }
  },
  {
    id: 'quick-sketch',
    title: 'Quick Sketch',
    description: 'Draw something in your surroundings',
    category: 'creative',
    duration: 7,
    difficulty: 1,
    requirements: {
      minMood: 2,
      minEnergy: 2,
      noiseLevel: ['quiet', 'moderate', 'noisy'],
      socialContext: ['alone', 'with-others']
    },
    icon: 'Palette',
    content: {
      type: 'guided',
      steps: [
        'Look around and pick an interesting object',
        'Focus on basic shapes first',
        'Add details gradually',
        'Don\'t worry about perfection!'
      ]
    }
  },
  // Physical
  {
    id: 'desk-stretches',
    title: 'Desk Stretches',
    description: 'Quick stretches for better posture',
    category: 'physical',
    duration: 5,
    difficulty: 1,
    requirements: {
      minMood: 1,
      minEnergy: 1,
      noiseLevel: ['quiet', 'moderate', 'noisy'],
      socialContext: ['alone', 'with-others']
    },
    icon: 'Zap',
    content: {
      type: 'guided',
      exercises: [
        {
          id: 'neck-rolls',
          instruction: 'Gently roll your neck in circles - 5 times each direction',
          type: 'breathing',
          duration: 1
        },
        {
          id: 'shoulder-shrugs',
          instruction: 'Lift shoulders to ears, hold 5 seconds, release. Repeat 5 times.',
          type: 'breathing',
          duration: 2
        }
      ]
    }
  },
  {
    id: 'breathing-exercise',
    title: '4-7-8 Breathing',
    description: 'Calming breath work for stress relief',
    category: 'physical',
    duration: 4,
    difficulty: 1,
    requirements: {
      minMood: 1,
      minEnergy: 1,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone']
    },
    icon: 'Wind',
    content: {
      type: 'guided',
      exercises: [
        {
          id: 'breathing-478',
          instruction: 'Inhale for 4, hold for 7, exhale for 8. Repeat 4 times.',
          type: 'breathing',
          duration: 4
        }
      ]
    }
  },
  // Mental
  {
    id: 'gratitude-moment',
    title: 'Gratitude Reflection',
    description: 'Focus on 3 things you\'re grateful for',
    category: 'mental',
    duration: 5,
    difficulty: 1,
    requirements: {
      minMood: 2,
      minEnergy: 1,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone']
    },
    icon: 'Heart',
    content: {
      type: 'guided',
      prompts: [
        'Think of someone who made you smile recently',
        'Recall a small pleasure from today',
        'Consider a challenge that helped you grow'
      ]
    }
  },
  {
    id: 'memory-game',
    title: 'Memory Challenge',
    description: 'Quick brain training exercise',
    category: 'mental',
    duration: 6,
    difficulty: 3,
    requirements: {
      minMood: 3,
      minEnergy: 3,
      noiseLevel: ['quiet'],
      socialContext: ['alone']
    },
    icon: 'Brain',
    content: {
      type: 'interactive',
      exercises: [
        {
          id: 'number-sequence',
          instruction: 'Remember this sequence: 7, 3, 9, 2, 5, 8',
          type: 'text-input'
        }
      ]
    }
  },
  // Social
  {
    id: 'conversation-starter',
    title: 'Conversation Prep',
    description: 'Prepare interesting topics for social interactions',
    category: 'social',
    duration: 5,
    difficulty: 2,
    requirements: {
      minMood: 3,
      minEnergy: 2,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone', 'with-others']
    },
    icon: 'MessageCircle',
    content: {
      type: 'text',
      prompts: [
        'What\'s an interesting article or news story you read recently?',
        'Think of a question that could lead to meaningful conversation',
        'Prepare a genuine compliment for someone in your life'
      ]
    }
  },
  // Practical
  {
    id: 'daily-planning',
    title: 'Priority Planning',
    description: 'Organize your top 3 priorities',
    category: 'practical',
    duration: 6,
    difficulty: 2,
    requirements: {
      minMood: 2,
      minEnergy: 2,
      noiseLevel: ['quiet', 'moderate'],
      socialContext: ['alone']
    },
    icon: 'CheckSquare',
    content: {
      type: 'guided',
      steps: [
        'List everything on your mind',
        'Identify the 3 most important items',
        'Estimate time needed for each',
        'Choose which to tackle first'
      ]
    }
  },
  {
    id: 'expense-check',
    title: 'Quick Expense Review',
    description: 'Review and categorize recent spending',
    category: 'practical',
    duration: 8,
    difficulty: 2,
    requirements: {
      minMood: 2,
      minEnergy: 2,
      noiseLevel: ['quiet'],
      socialContext: ['alone']
    },
    icon: 'DollarSign',
    content: {
      type: 'guided',
      steps: [
        'Check your last 5 transactions',
        'Categorize them (food, transport, entertainment, etc.)',
        'Note any unexpected expenses',
        'Set one small saving goal for tomorrow'
      ]
    }
  }
];