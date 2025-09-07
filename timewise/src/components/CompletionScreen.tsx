import React, { useEffect, useState } from 'react';
import { Trophy, Flame, Star, ArrowRight, Home, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryName } from '../utils/recommendations';

export function CompletionScreen() {
  const { state, dispatch } = useApp();
  const { userProgress, achievements } = state;
  const [showAchievement, setShowAchievement] = useState(false);
  const [newAchievement, setNewAchievement] = useState<any>(null);

  useEffect(() => {
    // Check if there's a new achievement
    const recentAchievements = achievements.filter(a => a.unlocked);
    if (recentAchievements.length > 0) {
      const latest = recentAchievements[recentAchievements.length - 1];
      setNewAchievement(latest);
      setShowAchievement(true);
    }
  }, [achievements]);

  const goHome = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
  };

  const viewProgress = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'progress' });
  };

  const continueSession = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Achievement Celebration */}
        {showAchievement && newAchievement && (
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border border-yellow-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Achievement Unlocked!</h3>
              <div className="bg-yellow-50 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800">{newAchievement.title}</h4>
                <p className="text-sm text-yellow-700">{newAchievement.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Completion Card */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Excellent Work!</h1>
          <p className="text-gray-600 mb-6">
            You've successfully completed another micro-productivity session. Every small step counts toward your goals!
          </p>

          {/* Progress Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">{userProgress.experiencePoints}</div>
              <div className="text-xs text-gray-500">XP Total</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">{userProgress.currentStreak}</div>
              <div className="text-xs text-gray-500">Day Streak</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Trophy className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">{userProgress.totalActivities}</div>
              <div className="text-xs text-gray-500">Completed</div>
            </div>
          </div>

          {/* Streak Motivation */}
          {userProgress.currentStreak > 1 && (
            <div className="bg-orange-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-center space-x-2">
                <Flame className="w-5 h-5 text-orange-600" />
                <span className="font-semibold text-orange-800">
                  {userProgress.currentStreak} days in a row!
                </span>
              </div>
              <p className="text-sm text-orange-700 mt-1">
                Keep the momentum going tomorrow
              </p>
            </div>
          )}
        </div>

        {/* Category Progress */}
        {Object.keys(userProgress.categoriesCompleted).length > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h3>
            <div className="space-y-3">
              {Object.entries(userProgress.categoriesCompleted).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-gray-700">{getCategoryName(category)}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-gray-900">{count}</span>
                    <div className="w-12 h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 bg-blue-500 rounded-full"
                        style={{ width: `${Math.min((count / 10) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={continueSession}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center group"
          >
            Continue Productivity
            <ArrowRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
          </button>
          
          <div className="flex space-x-3">
            <button
              onClick={goHome}
              className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl border border-gray-200 transition-colors duration-200 flex items-center justify-center"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </button>
            <button
              onClick={viewProgress}
              className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Progress
            </button>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm italic">
            "Small daily improvements lead to stunning results."
          </p>
        </div>
      </div>
    </div>
  );
}