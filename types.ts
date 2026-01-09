
export type NavigationTab = 'overview' | 'daily-focus' | 'cave-mode' | 'routine' | 'manifesto';

export interface User {
  email: string;
  name: string;
}

export interface Goal {
  id: string;
  text: string;
  completed: boolean;
}

export interface RoutineItem {
  id: string;
  time: string;
  activity: string;
  completed: boolean;
  category: 'foco' | 'saude' | 'descanso';
}

export interface DailyFocus {
  notToDo: string[];
  mustDo: string[];
}

export interface CaveModeStats {
  duration: number; // 30, 60, 90
  daysRemaining: number;
  streak: number;
  startDate: string | null;
  isActive: boolean;
  goals: Goal[];
}

export interface UserAppData {
  stats: CaveModeStats;
  routine: RoutineItem[];
  dailyFocus: DailyFocus;
}
