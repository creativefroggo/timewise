import React from 'react';
import { useApp } from '../context/AppContext';
import { getCategoryName, getCategoryColor } from '../utils/recommendations';
import { icons, type IconName } from '../utils/icons';

export function RecommendationsScreen() {
  const { state, dispatch } = useApp();
  const { recommendedActivities, userContext } = state;

  console.log('RecommendationsScreen - Current State:', state);
  console.log('RecommendationsScreen - Activities:', recommendedActivities);
  console.log('RecommendationsScreen - UserContext:', userContext);

  const startActivity = (activity: any) => {
    dispatch({ type: 'SET_CURRENT_ACTIVITY', activity });
    dispatch({ type: 'SET_SCREEN', screen: 'activity' });
  };

  const goHome = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
  };

  const viewProgress = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'progress' });
  };

  if (!userContext) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pt-4">
          <button
            onClick={goHome}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <icons.ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Recommended for You</h1>
          <button
            onClick={viewProgress}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <icons.BarChart3 className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Context Summary */}
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <icons.Clock className="w-4 h-4 text-gray-500 mr-1" />
                <span className="text-gray-700">{userContext.timeAvailable} min</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700">
                  {['😢', '😕', '😐', '😊', '😄'][userContext.mood - 1]} 
                  {['🪫', '🔋', '🔋', '🔋', '🔋'][userContext.energy - 1]}
                </span>
              </div>
            </div>
            <button
              onClick={goHome}
              className="text-blue-500 font-medium hover:text-blue-600 transition-colors duration-200"
            >
              Adjust
            </button>
          </div>
        </div>

        {/* Recommendations */}
        {recommendedActivities.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <icons.Home className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Perfect Match</h3>
            <p className="text-gray-600 mb-4">
              We couldn't find activities that perfectly fit your current context. Try adjusting your mood, energy, or time available.
            </p>
            <button
              onClick={goHome}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Adjust Context
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {recommendedActivities.map((activity, index) => {
              const IconComponent = icons[activity.icon as keyof typeof icons];
              
              return (
                <div
                  key={activity.id}
                  className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getCategoryColor(activity.category)} bg-opacity-10`}>
                        <IconComponent className={`w-6 h-6 ${getCategoryColor(activity.category).replace('bg-', 'text-')}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{activity.title}</h3>
                        <p className="text-gray-600 text-sm">{activity.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <icons.Clock className="w-4 h-4 mr-1" />
                        <span>{activity.duration} min</span>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)} bg-opacity-10 ${getCategoryColor(activity.category).replace('bg-', 'text-')}`}>
                        {getCategoryName(activity.category)}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => startActivity(activity)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center group"
                    >
                      <icons.Play className="w-4 h-4 mr-1 group-hover:translate-x-0.5 transition-transform duration-200" />
                      Start
                    </button>
                  </div>

                  {index === 0 && (
                    <div className="mt-3 px-3 py-2 bg-blue-50 rounded-lg">
                      <p className="text-xs text-blue-700 font-medium">⭐ Perfect match for your current state</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8 flex space-x-3">
          <button
            onClick={goHome}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl border border-gray-200 transition-colors duration-200 flex items-center justify-center"
          >
            <icons.Home className="w-4 h-4 mr-2" />
            New Assessment
          </button>
          <button
            onClick={viewProgress}
            className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center"
          >
            <icons.BarChart3 className="w-4 h-4 mr-2" />
            Progress
          </button>
        </div>
      </div>
    </div>
  );
}