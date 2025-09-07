import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ContextAssessment } from './components/ContextAssessment';
import { RecommendationsScreen } from './components/RecommendationsScreen';
import { ActivityScreen } from './components/ActivityScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { ProgressScreen } from './components/ProgressScreen';

function AppContent() {
  const { state } = useApp();

  const renderScreen = () => {
    return (
      <Suspense fallback={<LoadingScreen />}>
        {(() => {
          switch (state.currentScreen) {
            case 'onboarding':
              return <OnboardingScreen />;
            case 'context-assessment':
              return <ContextAssessment />;
            case 'recommendations':
              return <RecommendationsScreen />;
            case 'activity':
              return <ActivityScreen />;
            case 'completion':
              return <CompletionScreen />;
            case 'progress':
              return <ProgressScreen />;
            default:
              return <OnboardingScreen />;
          }
        })()}
      </Suspense>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {renderScreen()}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;