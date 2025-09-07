import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getCategoryColor } from '../utils/recommendations';
import { icons } from '../utils/icons';

export function ActivityScreen() {
  const { state, dispatch } = useApp();
  const { currentActivity } = state;
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (currentActivity) {
      setTimeLeft(currentActivity.duration * 60); // Convert minutes to seconds
    }
  }, [currentActivity]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => {
          if (timeLeft <= 1) {
            setIsActive(false);
            return 0;
          }
          return timeLeft - 1;
        });
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  if (!currentActivity) {
    return <div>Loading...</div>;
  }

  const IconComponent = Icons[currentActivity.icon as keyof typeof Icons] as React.ComponentType<any>;
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setCompleted(true);
    dispatch({ type: 'COMPLETE_ACTIVITY', activityId: currentActivity.id });
    
    setTimeout(() => {
      dispatch({ type: 'SET_SCREEN', screen: 'completion' });
    }, 2000);
  };

  const goBack = () => {
    dispatch({ type: 'SET_SCREEN', screen: 'recommendations' });
  };

  const resetTimer = () => {
    setTimeLeft(currentActivity.duration * 60);
    setIsActive(false);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Well Done!</h2>
          <p className="text-gray-600">Activity completed successfully</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pt-4">
          <button
            onClick={goBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          
          <div className="text-center">
            <div className="text-sm font-medium text-gray-500">
              {formatTime(timeLeft)}
            </div>
            <div className="w-32 h-2 bg-gray-200 rounded-full mt-1">
              <div 
                className="h-2 bg-blue-500 rounded-full transition-all duration-300"
                style={{ 
                  width: `${((currentActivity.duration * 60 - timeLeft) / (currentActivity.duration * 60)) * 100}%` 
                }}
              />
            </div>
          </div>

          <div className="flex space-x-1">
            <button
              onClick={() => setIsActive(!isActive)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              {isActive ? 
                <Pause className="w-5 h-5 text-gray-600" /> : 
                <Play className="w-5 h-5 text-gray-600" />
              }
            </button>
            <button
              onClick={resetTimer}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <RotateCcw className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Activity Header */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-start space-x-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${getCategoryColor(currentActivity.category)} bg-opacity-10`}>
              <IconComponent className={`w-8 h-8 ${getCategoryColor(currentActivity.category).replace('bg-', 'text-')}`} />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900 mb-2">{currentActivity.title}</h1>
              <p className="text-gray-600">{currentActivity.description}</p>
            </div>
          </div>
        </div>

        {/* Activity Content */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          {currentActivity.content.type === 'guided' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow These Steps:</h3>
              {currentActivity.content.steps?.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-4 rounded-xl transition-all duration-200 ${
                    index <= currentStep ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                    index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <p className="text-gray-700 flex-1">{step}</p>
                </div>
              ))}
              
              {currentStep < (currentActivity.content.steps?.length || 0) - 1 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition-colors duration-200 mt-6"
                >
                  Next Step
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl transition-colors duration-200 mt-6 flex items-center justify-center"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Complete Activity
                </button>
              )}
            </div>
          )}

          {currentActivity.content.type === 'text' && (
            <div className="space-y-4">
              {currentActivity.content.prompts && (
                <>
                  <h3 className="text-lg font-semibold text-gray-900">Writing Prompt:</h3>
                  <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-500">
                    <p className="text-gray-700 italic">
                      {currentActivity.content.prompts[Math.floor(Math.random() * currentActivity.content.prompts.length)]}
                    </p>
                  </div>
                  
                  <textarea
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Start writing your thoughts here..."
                    className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  />
                </>
              )}

              {currentActivity.content.steps && (
                <>
                  <h3 className="text-lg font-semibold text-gray-900">Instructions:</h3>
                  <div className="space-y-2">
                    {currentActivity.content.steps.map((step, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-xs font-bold text-blue-600 mt-0.5">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
              
              <button
                onClick={handleComplete}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl transition-colors duration-200 flex items-center justify-center mt-6"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Complete Activity
              </button>
            </div>
          )}

          {currentActivity.content.type === 'interactive' && currentActivity.content.exercises && (
            <div className="space-y-4">
              {currentActivity.content.exercises.map((exercise, index) => (
                <div key={exercise.id} className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">{exercise.instruction}</h3>
                  
                  {exercise.type === 'multiple-choice' && exercise.options && (
                    <div className="space-y-2">
                      {exercise.options.map((option, optionIndex) => (
                        <button
                          key={optionIndex}
                          className="w-full text-left p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}

                  {exercise.type === 'text-input' && (
                    <input
                      type="text"
                      placeholder="Your answer..."
                      className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    />
                  )}

                  {exercise.type === 'breathing' && (
                    <div className="text-center py-8">
                      <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <div className="w-20 h-20 bg-blue-200 rounded-full"></div>
                      </div>
                      <p className="text-gray-600">Follow the breathing rhythm</p>
                    </div>
                  )}
                </div>
              ))}
              
              <button
                onClick={handleComplete}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl transition-colors duration-200 flex items-center justify-center mt-6"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Complete Activity
              </button>
            </div>
          )}
        </div>

        {/* Timer Controls */}
        <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-600">Session Timer</span>
            </div>
            <div className="text-lg font-mono font-bold text-gray-900">
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}