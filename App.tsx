
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './views/Overview';
import { Manifesto } from './views/Manifesto';
import { CaveModeSetup } from './views/CaveModeSetup';
import { RoutineManager } from './views/RoutineManager';
import { DailyFocusView } from './views/DailyFocus';
import { Auth } from './views/Auth';
import { NavigationTab, RoutineItem, CaveModeStats, User, DailyFocus } from './types';
import { INITIAL_ROUTINE } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('arben_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('overview');
  
  // Data states
  const [routine, setRoutine] = useState<RoutineItem[]>([]);
  const [stats, setStats] = useState<CaveModeStats | null>(null);
  const [dailyFocus, setDailyFocus] = useState<DailyFocus>({ notToDo: [], mustDo: [] });
  const [isSaving, setIsSaving] = useState(false);

  // Global listener for tab changes
  useEffect(() => {
    const handleTabChange = (e: any) => {
      if (e.detail) setActiveTab(e.detail as NavigationTab);
    };
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  // Load data when user changes
  useEffect(() => {
    if (currentUser) {
      const userData = localStorage.getItem(`arben_data_${currentUser.email}`);
      if (userData) {
        const parsed = JSON.parse(userData);
        setRoutine(parsed.routine || INITIAL_ROUTINE);
        setStats(parsed.stats);
        setDailyFocus(parsed.dailyFocus || { notToDo: [], mustDo: [] });
      } else {
        // Initial setup for new user
        setRoutine(INITIAL_ROUTINE);
        setDailyFocus({ notToDo: [], mustDo: [] });
        setStats({
          duration: 30,
          daysRemaining: 30,
          streak: 0,
          startDate: null,
          isActive: false,
          goals: [
            { id: '1', text: '', completed: false },
            { id: '2', text: '', completed: false },
            { id: '3', text: '', completed: false },
          ]
        });
      }
    }
  }, [currentUser]);

  // Save data automatically when state changes
  useEffect(() => {
    if (currentUser && stats) {
      setIsSaving(true);
      const dataToSave = { routine, stats, dailyFocus };
      localStorage.setItem(`arben_data_${currentUser.email}`, JSON.stringify(dataToSave));
      
      const timer = setTimeout(() => setIsSaving(false), 800);
      return () => clearTimeout(timer);
    }
  }, [routine, stats, dailyFocus, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('arben_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('arben_current_user');
    setActiveTab('overview');
  };

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  // Ensure stats is not null before rendering main content
  if (!stats) return null;

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview stats={stats} routine={routine} setStats={setStats} />;
      case 'daily-focus':
        return <DailyFocusView dailyFocus={dailyFocus} setDailyFocus={setDailyFocus} />;
      case 'manifesto':
        return <Manifesto />;
      case 'cave-mode':
        return <CaveModeSetup stats={stats} setStats={setStats} setActiveTab={setActiveTab} />;
      case 'routine':
        return <RoutineManager routine={routine} setRoutine={setRoutine} />;
      default:
        return <Overview stats={stats} routine={routine} setStats={setStats} />;
    }
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        isSaving={isSaving}
        userName={currentUser.name}
      />
      <main className="flex-1 overflow-y-auto pb-10">
        <div className="max-w-5xl mx-auto px-6 pt-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
