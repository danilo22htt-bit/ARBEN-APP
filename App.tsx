
import React, { useState, useEffect, useCallback } from 'react';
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
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('overview');
  const [isInitialLoadComplete, setIsInitialLoadComplete] = useState(false);
  
  // Data states
  const [routine, setRoutine] = useState<RoutineItem[]>(INITIAL_ROUTINE);
  const [stats, setStats] = useState<CaveModeStats>({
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

  // 1. Carregamento Inicial Atômico
  useEffect(() => {
    if (currentUser) {
      const userData = localStorage.getItem(`arben_data_${currentUser.email}`);
      if (userData) {
        try {
          const parsed = JSON.parse(userData);
          
          // Lógica de Sincronização Temporal (Dia do Ciclo)
          if (parsed.stats && parsed.stats.isActive && parsed.stats.startDate) {
            const start = new Date(parsed.stats.startDate);
            const now = new Date();
            
            // Calcula diferença em dias (considerando apenas a data, ignorando horas para ser preciso ao dia)
            const diffTime = now.getTime() - start.getTime();
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            
            const calculatedDaysRemaining = Math.max(0, parsed.stats.duration - diffDays);
            
            // Se o ciclo acabou
            if (calculatedDaysRemaining === 0 && parsed.stats.daysRemaining > 0) {
              parsed.stats.isActive = false;
            }
            
            parsed.stats.daysRemaining = calculatedDaysRemaining;
          }

          if (parsed.routine) setRoutine(parsed.routine);
          if (parsed.stats) setStats(parsed.stats);
          if (parsed.dailyFocus) setDailyFocus(parsed.dailyFocus);
        } catch (e) {
          console.error("Erro ao carregar dados do usuário:", e);
        }
      } else {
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
      setIsInitialLoadComplete(true);
    } else {
      setIsInitialLoadComplete(false);
    }
  }, [currentUser]);

  // 2. Salvamento Automático Protegido
  useEffect(() => {
    if (currentUser && isInitialLoadComplete) {
      setIsSaving(true);
      const dataToSave = { routine, stats, dailyFocus };
      localStorage.setItem(`arben_data_${currentUser.email}`, JSON.stringify(dataToSave));
      
      const timer = setTimeout(() => setIsSaving(false), 800);
      return () => clearTimeout(timer);
    }
  }, [routine, stats, dailyFocus, currentUser, isInitialLoadComplete]);

  const handleLogin = (user: User) => {
    localStorage.setItem('arben_current_user', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('arben_current_user');
    setCurrentUser(null);
    setIsInitialLoadComplete(false);
    setActiveTab('overview');
    setRoutine(INITIAL_ROUTINE);
    setStats({
      duration: 30,
      daysRemaining: 30,
      streak: 0,
      startDate: null,
      isActive: false,
      goals: [{id:'1', text:'', completed:false}, {id:'2', text:'', completed:false}, {id:'3', text:'', completed:false}]
    });
  };

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  if (!isInitialLoadComplete) {
    return (
      <div className="h-screen bg-black flex items-center justify-center text-white font-black tracking-widest uppercase">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-t-2 border-white rounded-full animate-spin"></div>
          Sincronizando Protocolo...
        </div>
      </div>
    );
  }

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
