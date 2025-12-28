
import React, { useState, useEffect } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import QuizScreen from './screens/QuizScreen';
import DashboardScreen from './screens/DashboardScreen';
import DailyPlanScreen from './screens/DailyPlanScreen';
import ProgressScreen from './screens/ProgressScreen';
import MotivationScreen from './screens/MotivationScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import { Screen, UserData } from './types';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('WELCOME');
  const [userData, setUserData] = useState<UserData>({
    name: 'Ana',
    targetWeight: 60,
    currentWeight: 72,
    difficulty: '',
    routine: '',
    completedTasks: [],
    streak: 5
  });

  const handleStartQuiz = () => setCurrentScreen('QUIZ');
  const handleFinishQuiz = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
    setCurrentScreen('DASHBOARD');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'WELCOME': return <WelcomeScreen onStart={handleStartQuiz} />;
      case 'QUIZ': return <QuizScreen onFinish={handleFinishQuiz} />;
      case 'DASHBOARD': return <DashboardScreen userData={userData} onNavigate={setCurrentScreen} />;
      case 'DAILY_PLAN': return <DailyPlanScreen userData={userData} onUpdate={setUserData} />;
      case 'PROGRESS': return <ProgressScreen userData={userData} />;
      case 'MOTIVATION': return <MotivationScreen />;
      case 'PROFILE': return <ProfileScreen userData={userData} onReset={() => setCurrentScreen('WELCOME')} />;
      default: return <WelcomeScreen onStart={handleStartQuiz} />;
    }
  };

  const showNav = !['WELCOME', 'QUIZ'].includes(currentScreen);

  return (
    <div className="phone-container flex flex-col bg-white">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {renderScreen()}
      </div>
      {showNav && (
        <BottomNav activeTab={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
};

export default App;
