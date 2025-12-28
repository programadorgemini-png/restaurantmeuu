
export type Screen = 'WELCOME' | 'QUIZ' | 'DASHBOARD' | 'DAILY_PLAN' | 'PROGRESS' | 'MOTIVATION' | 'PROFILE';

export interface UserData {
  name: string;
  targetWeight: number;
  currentWeight: number;
  difficulty: string;
  routine: string;
  completedTasks: string[];
  streak: number;
}

export interface Task {
  id: string;
  title: string;
  icon: string;
  completed: boolean;
}
