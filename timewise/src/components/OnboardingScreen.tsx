import React, { useState } from 'react';
import { icons } from '../utils/icons';
import { useApp } from '../context/AppContext';

const onboardingSteps = [
  {
    icon: icons.Clock,
    title: "Transform Dead Time",
    description: "Turn waiting periods and commutes into productive micro-sessions tailored to your situation."
  },
  {
    icon: icons.Zap,
    title: "Context-Aware Intelligence",
    description: "Our AI understands your mood, energy, and environment to suggest perfect activities."
  },
  {
    icon: icons.Brain,
    title: "Micro-Learning Magic",
    description: "Build skills, practice creativity, and grow through focused 5-15 minute sessions."
  },
  {
    icon: icons.Target,
    title: "Progress That Sticks",
    description: "Track streaks, earn achievements, and see your cumulative growth over time."
  }
];

export function OnboardingScreen() {
  const { dispatch } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      dispatch({ type: 'SET_ONBOARDING_COMPLETE', complete: true });
      dispatch({ type: 'SET_SCREEN', screen: 'context-assessment' });
    }
  };

  const step = onboardingSteps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <icons.Clock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">TimeWise</h1>
          <p className="text-gray-600">Context-aware micro-productivity</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex space-x-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 transform transition-transform duration-500 hover:scale-105">
            <IconComponent className="w-10 h-10 text-blue-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h2>
          <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <button
            onClick={nextStep}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center group shadow-lg hover:shadow-xl"
          >
            {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Continue'}
            <icons.ArrowRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
          </button>
          
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="w-full text-gray-500 hover:text-gray-700 font-medium py-2 transition-colors duration-200"
            >
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}