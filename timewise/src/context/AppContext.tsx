import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { UserContext, UserProgress, Activity, Achievement } from '../types';
import { activities } from '../data/activities';
import { achievements as allAchievements } from '../data/achievements';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AppState {
  currentScreen: string;
  userContext: UserContext | null;
  recommendedActivities: Activity[];
  currentActivity: Activity | null;
  userProgress: UserProgress;
  achievements: Achievement[];
  onboardingComplete: boolean;
}

type AppAction = 
  | { type: 'SET_SCREEN'; screen: string }
  | { type: 'SET_USER_CONTEXT'; context: UserContext }
  | { type: 'SET_RECOMMENDED_ACTIVITIES'; activities: Activity[] }
  | { type: 'SET_CURRENT_ACTIVITY'; activity: Activity | null }
  | { type: 'COMPLETE_ACTIVITY'; activityId: string }
  | { type: 'SET_ONBOARDING_COMPLETE'; complete: boolean }
  | { type: 'LOAD_PROGRESS'; progress: UserProgress };

const initialProgress: UserProgress = {
  totalActivities: 0,
  currentStreak: 0,
  longestStreak: 0,
  experiencePoints: 0,
  categoriesCompleted: {
    'skill-building': 0,
    'creative': 0,
    'physical': 0,
    'mental': 0,
    'social': 0,
    'practical': 0
  },
  achievementsUnlocked: [],
  lastActivityDate: undefined
};

const initialState: AppState = {
  currentScreen: 'onboarding',
  userContext: null,
  recommendedActivities: [],
  currentActivity: null,
  userProgress: {
    ...initialProgress,
    categoriesCompleted: {
      'skill-building': 0,
      'creative': 0,
      'physical': 0,
      'mental': 0,
      'social': 0,
      'practical': 0
    }
  },
  achievements: allAchievements.map(a => ({ ...a, unlocked: false })),
  onboardingComplete: false
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, currentScreen: action.screen };
      
    case 'SET_USER_CONTEXT':
      return { ...state, userContext: action.context };
      
    case 'SET_RECOMMENDED_ACTIVITIES':
      return { ...state, recommendedActivities: action.activities || [] };
    
    case 'SET_CURRENT_ACTIVITY':
      return { ...state, currentActivity: action.activity };
    
    case 'COMPLETE_ACTIVITY':
      const activity = activities.find(a => a.id === action.activityId);
      if (!activity) return state;
      
      const today = new Date().toDateString();
      const wasYesterday = state.userProgress.lastActivityDate && 
        new Date(state.userProgress.lastActivityDate).toDateString() === 
        new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
      
      const newStreak = state.userProgress.lastActivityDate === today 
        ? state.userProgress.currentStreak
        : wasYesterday || !state.userProgress.lastActivityDate
        ? state.userProgress.currentStreak + 1
        : 1;
      
      const newProgress: UserProgress = {
        ...state.userProgress,
        totalActivities: state.userProgress.totalActivities + 1,
        currentStreak: newStreak,
        longestStreak: Math.max(state.userProgress.longestStreak, newStreak),
        experiencePoints: state.userProgress.experiencePoints + (activity.difficulty * 10),
        categoriesCompleted: {
          ...state.userProgress.categoriesCompleted,
          [activity.category]: (state.userProgress.categoriesCompleted[activity.category] || 0) + 1
        },
        lastActivityDate: today
      };
      
      // Check for new achievements
      const newlyUnlocked = allAchievements.filter(
        achievement => 
          achievement.condition(newProgress) && 
          !state.userProgress.achievementsUnlocked.includes(achievement.id)
      );
      
      if (newlyUnlocked.length > 0) {
        newProgress.achievementsUnlocked = [
          ...state.userProgress.achievementsUnlocked,
          ...newlyUnlocked.map(a => a.id)
        ];
      }
      
      return {
        ...state,
        userProgress: newProgress,
        achievements: state.achievements.map(a => ({
          ...a,
          unlocked: newProgress.achievementsUnlocked.includes(a.id)
        })),
        currentActivity: null
      };
    
    case 'SET_ONBOARDING_COMPLETE':
      return { ...state, onboardingComplete: action.complete };
    
    case 'LOAD_PROGRESS':
      return {
        ...state,
        userProgress: action.progress,
        achievements: allAchievements.map(a => ({
          ...a,
          unlocked: action.progress.achievementsUnlocked.includes(a.id)
        }))
      };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [savedProgress, setSavedProgress] = useLocalStorage('timewise-progress', initialProgress);
  const [savedOnboarding, setSavedOnboarding] = useLocalStorage('timewise-onboarding', false);

  useEffect(() => {
    dispatch({ type: 'LOAD_PROGRESS', progress: savedProgress });
    dispatch({ type: 'SET_ONBOARDING_COMPLETE', complete: savedOnboarding });
    if (savedOnboarding) {
      dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
    }
  }, [savedProgress, savedOnboarding]);

  useEffect(() => {
    setSavedProgress(state.userProgress);
  }, [state.userProgress, setSavedProgress]);

  useEffect(() => {
    setSavedOnboarding(state.onboardingComplete);
  }, [state.onboardingComplete, setSavedOnboarding]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}