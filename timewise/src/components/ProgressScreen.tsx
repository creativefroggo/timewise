import React from 'react';
import { ArrowLeft, Trophy, Flame, Star, Target, Calendar, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryName, getCategoryColor } from '../utils/recommendations';
import * as Icons from 'lucide-react';

export function ProgressScreen() {
  const { state, dispatch } = useApp();
  const { userProgress, achievements } = state;

  const goBack = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
  };

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const nextAchievements = achievements.filter(a => !a.unlocked).slice(0, 3);

  const totalCategories = Object.keys(userProgress.categoriesCompleted).length;
  const totalActivitiesInCategories = Object.values(userProgress.categoriesCompleted).reduce((sum, count) => sum + count, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6 pt-4">
          <button
            onClick={goBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 mr-4"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Your Progress</h1>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{userProgress.totalActivities}</div>
                <div className="text-sm text-gray-500">Activities</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{userProgress.currentStreak}</div>
                <div className="text-sm text-gray-500">Day Streak</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{userProgress.experiencePoints}</div>
                <div className="text-sm text-gray-500">Experience</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{unlockedAchievements.length}</div>
                <div className="text-sm text-gray-500">Achievements</div>
              </div>
            </div>
          </div>
        </div>

        {/* Streak Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Streak Progress</h3>
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-orange-600">{userProgress.currentStreak} days</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Current: {userProgress.currentStreak} days</span>
              <span>Best: {userProgress.longestStreak} days</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-orange-500 h-3 rounded-full transition-all duration-500"
                style={{ 
                  width: `${Math.min((userProgress.currentStreak / Math.max(userProgress.longestStreak, 7)) * 100, 100)}%` 
                }}
              />
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              {userProgress.currentStreak === 0 
                ? "Start your first activity to begin your streak!"
                : userProgress.currentStreak < 3
                ? "Great start! Keep it going to build momentum."
                : userProgress.currentStreak < 7
                ? "You're building a great habit! Keep it up!"
                : "Amazing consistency! You're a productivity master!"
              }
            </p>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Activity Categories</h3>
            <div className="text-sm text-gray-500">{totalCategories}/6 explored</div>
          </div>

          {Object.keys(userProgress.categoriesCompleted).length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Complete your first activity to see category progress</p>
            </div>
          ) : (
            <div className="space-y-4">
              {Object.entries(userProgress.categoriesCompleted)
                .sort(([,a], [,b]) => b - a)
                .map(([category, count]) => {
                  const percentage = Math.round((count / totalActivitiesInCategories) * 100);
                  return (
                    <div key={category}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 font-medium">{getCategoryName(category)}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{count} activities</span>
                          <span className="text-sm font-bold text-gray-900">{percentage}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${getCategoryColor(category)}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
          
          {unlockedAchievements.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              <Trophy className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Complete activities to unlock achievements</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {unlockedAchievements.map((achievement) => {
                  const IconComponent = Icons[achievement.icon as keyof typeof Icons] as React.ComponentType<any>;
                  return (
                    <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-yellow-800">{achievement.title}</h4>
                        <p className="text-sm text-yellow-700">{achievement.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {nextAchievements.length > 0 && (
                <>
                  <h4 className="font-semibold text-gray-900 mb-3">Next Achievements</h4>
                  <div className="space-y-2">
                    {nextAchievements.map((achievement) => {
                      const IconComponent = Icons[achievement.icon as keyof typeof Icons] as React.ComponentType<any>;
                      return (
                        <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                          <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                            <IconComponent className="w-4 h-4 text-gray-500" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-700">{achievement.title}</h4>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Motivational Section */}
        <div className="bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl p-6 text-white text-center">
          <h3 className="text-lg font-bold mb-2">Keep Growing!</h3>
          <p className="text-blue-100 mb-4">
            You've invested {Math.round(userProgress.totalActivities * 8)} minutes in your personal development.
          </p>
          <button
            onClick={goBack}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Continue Learning
          </button>
        </div>
      </div>
    </div>
  );
}