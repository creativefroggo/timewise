import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { UserContext } from '../types';
import { getRecommendedActivities } from '../utils/recommendations';
import { icons } from '../utils/icons';

export function ContextAssessment() {
  const { state, dispatch } = useApp();
  console.log('Current app state:', state);
  
  const [context, setContext] = useState<UserContext>({
    mood: 3,
    energy: 3,
    timeAvailable: 10,
    environment: 'indoors',
    noiseLevel: 'moderate',
    socialContext: 'alone'
  });
  
  // Log context changes for debugging
  const updateContext = (updates: Partial<UserContext>) => {
    const newContext = { ...context, ...updates };
    console.log('Updating context:', updates, 'New context:', newContext);
    setContext(newContext);
  };
  
  useEffect(() => {
    console.log('Context updated:', context);
  }, [context]);

  const handleSubmit = () => {
    try {
      // Log current context before finding recommendations
      console.log('Submitting with context:', {
        mood: context.mood,
        energy: context.energy,
        timeAvailable: context.timeAvailable,
        environment: context.environment,
        noiseLevel: context.noiseLevel,
        socialContext: context.socialContext
      });
      
      // Get recommendations
      const recommendations = getRecommendedActivities(context);
      console.log('Found recommendations:', recommendations?.length || 0, 'activities');
      
      // Log each recommendation for debugging
      recommendations?.forEach((rec, i) => {
        console.log(`Recommendation ${i + 1}:`, {
          id: rec.id,
          title: rec.title,
          duration: rec.duration,
          requirements: rec.requirements
        });
      });
      
      // Update app state and navigate
      dispatch({ type: 'SET_USER_CONTEXT', context });
      dispatch({ type: 'SET_RECOMMENDED_ACTIVITIES', activities: recommendations });
      dispatch({ type: 'SET_SCREEN', screen: 'recommendations' });
      
      console.log('Navigation complete - check recommendations screen');
      
    } catch (error) {
      console.error('Error in handleSubmit:', error);
    }
  };

  const environments = [
    { id: 'transit', label: 'On Transit', icon: '🚇' },
    { id: 'waiting', label: 'Waiting Room', icon: '⏰' },
    { id: 'cafe', label: 'Café/Coffee Shop', icon: '☕' },
    { id: 'office', label: 'Office Break', icon: '🏢' },
    { id: 'home', label: 'At Home', icon: '🏠' },
    { id: 'outdoor', label: 'Outdoors', icon: '🌳' }
  ];

  const timeOptions = [
    { value: 5, label: '5 min' },
    { value: 10, label: '10 min' },
    { value: 15, label: '15 min' },
    { value: 20, label: '20 min' },
    { value: 30, label: '30+ min' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quick Context Check</h1>
          <p className="text-gray-600">Help us find the perfect activity for your situation</p>
        </div>

        <div className="space-y-6">
          {/* Mood & Energy */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">How are you feeling?</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() => setContext({ ...context, mood: level })}
                      className={`w-12 h-12 rounded-xl border-2 transition-all duration-200 ${
                        context.mood === level
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {['😢', '😕', '😐', '😊', '😄'][level - 1]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Energy Level</label>
                <div className="flex space-x-2">
                  {[
                    { level: 1, label: 'Very Low', fillWidth: '20%' },
                    { level: 2, label: 'Low', fillWidth: '40%' },
                    { level: 3, label: 'Medium', fillWidth: '60%' },
                    { level: 4, label: 'High', fillWidth: '80%' },
                    { level: 5, label: 'Very High', fillWidth: '95%' }
                  ].map(({ level, label, fillWidth }) => (
                    <button
                      key={level}
                      onClick={() => setContext({ ...context, energy: level })}
                      className={`w-20 h-20 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center ${
                        context.energy === level
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={label}
                    >
                      <div className="relative w-10 h-16 border-2 border-gray-400 rounded-md overflow-hidden mb-1">
                        {/* Battery connector top */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-2 bg-gray-400 rounded-sm" />
                        {/* Battery fill */}
                        <div 
                          className={`absolute bottom-0 left-0 w-full transition-all duration-200 ${
                            context.energy === level ? 'bg-emerald-500' : 'bg-gray-300'
                          }`}
                          style={{ 
                            height: fillWidth,
                            transition: 'height 0.2s ease-in-out'
                          }}
                        />
                      </div>
                      <span className={`text-xs font-medium ${
                        context.energy === level ? 'text-emerald-700' : 'text-gray-600'
                      }`}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Time Available */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <Clock className="w-5 h-5 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Time Available</h3>
            </div>
            
            <div className="flex space-x-2">
              {timeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setContext({ ...context, timeAvailable: option.value })}
                  className={`flex-1 py-3 px-3 rounded-xl border-2 font-medium transition-all duration-200 ${
                    context.timeAvailable === option.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Environment */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <MapPin className="w-5 h-5 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Where are you?</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {environments.map((env) => (
                <button
                  key={env.id}
                  onClick={() => setContext({ ...context, environment: env.id })}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    context.environment === env.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{env.icon}</div>
                  <div className="text-sm font-medium text-gray-900">{env.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Context Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Environment Details</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center mb-2">
                  <Volume2 className="w-4 h-4 text-gray-600 mr-2" />
                  <label className="text-sm font-medium text-gray-700">Noise Level</label>
                </div>
                <div className="flex space-x-2">
                  {[
                    { id: 'quiet', label: 'Quiet' },
                    { id: 'moderate', label: 'Moderate' },
                    { id: 'noisy', label: 'Noisy' }
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setContext({ ...context, noiseLevel: option.id })}
                      className={`flex-1 py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                        context.noiseLevel === option.id
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center mb-2">
                  <Users className="w-4 h-4 text-gray-600 mr-2" />
                  <label className="text-sm font-medium text-gray-700">Social Context</label>
                </div>
                <div className="flex space-x-2">
                  {[
                    { id: 'alone', label: 'Alone' },
                    { id: 'with-others', label: 'With Others' }
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setContext({ ...context, socialContext: option.id })}
                      className={`flex-1 py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                        context.socialContext === option.id
                          ? 'border-pink-500 bg-pink-50 text-pink-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center group shadow-lg hover:shadow-xl"
          >
            Find Perfect Activities
            <ChevronRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}