import { UserContext, Activity } from '../types';
import { activities } from '../data/activities';

/**
 * Get recommended activities based on the user's current context
 */
export function getRecommendedActivities(context: UserContext): Activity[] {
  try {
    console.log('Finding activities for context:', context);
    
    // Filter activities based on context
    const suitable = activities.filter(activity => {
      const matches = {
        timeCheck: activity.duration <= context.timeAvailable,
        moodCheck: context.mood >= activity.requirements.minMood,
        energyCheck: context.energy >= activity.requirements.minEnergy,
        noiseCheck: activity.requirements.noiseLevel.includes(context.noiseLevel),
        socialCheck: activity.requirements.socialContext.includes(context.socialContext)
      };
      
      console.log(`Checking ${activity.title}:`, matches);
      
      return (
        matches.timeCheck &&
        matches.moodCheck &&
        matches.energyCheck &&
        matches.noiseCheck &&
        matches.socialCheck
      );
    });

    console.log('Found suitable activities:', suitable.length);

    // Sort by best match for energy and mood
    const recommendations = suitable
      .sort((a: Activity, b: Activity) => {
        const aScore = Math.abs(a.difficulty - context.energy);
        const bScore = Math.abs(b.difficulty - context.energy);
        return aScore - bScore;
      })
      .slice(0, 5);
    
    console.log('Final recommendations:', recommendations.map(r => r.title));
    return recommendations;
    
  } catch (error) {
    console.error('Error finding activities:', error);
    return [];
  }
}

/**
 * Get a user-friendly category name
 */
export function getCategoryName(category: string): string {
  const names: Record<string, string> = {
    'skill-building': 'Skill Building',
    'creative': 'Creative',
    'physical': 'Physical',
    'mental': 'Mental',
    'social': 'Social',
    'practical': 'Practical'
  };
  return names[category] || category;
}

/**
 * Get the Tailwind CSS color class for a category
 */
export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'skill-building': 'bg-blue-500',
    'creative': 'bg-purple-500',
    'physical': 'bg-green-500',
    'mental': 'bg-indigo-500',
    'social': 'bg-pink-500',
    'practical': 'bg-orange-500'
  };
  return colors[category] || 'bg-gray-500';
}
