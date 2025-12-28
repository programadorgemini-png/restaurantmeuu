
import React, { useState } from 'react';
import { CheckCircle2, Circle, Flame, Droplets, Footprints, Salad } from 'lucide-react';
import { UserData, Task } from '../types';

interface DailyPlanScreenProps {
  userData: UserData;
  onUpdate: (data: UserData) => void;
}

const DailyPlanScreen: React.FC<DailyPlanScreenProps> = ({ userData, onUpdate }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 'water', title: 'Beber 2L de Água', icon: 'water', completed: false },
    { id: 'walk', title: 'Caminhada 30min', icon: 'walk', completed: false },
    { id: 'meal', title: 'Alimentação Limpa', icon: 'meal', completed: true },
    { id: 'sleep', title: '8h de Sono', icon: 'sleep', completed: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="p-6 bg-white min-h-full pb-20">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Plano Diário</h1>
        <p className="text-gray-500">Um passo de cada vez, {userData.name}.</p>
      </header>

      <div className="bg-[#2ECC71]/10 rounded-3xl p-6 mb-8 border border-[#2ECC71]/20 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-[#2ECC71] rounded-2xl text-white">
            <Flame size={24} />
          </div>
          <div>
            <span className="block text-sm text-[#1E8449] font-bold">Streak Atual</span>
            <span className="text-2xl font-bold text-gray-800">{userData.streak} Dias</span>
          </div>
        </div>
        <div className="text-right">
           <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Meta Hoje</span>
           <span className="text-lg font-bold text-gray-700">{completedCount}/{tasks.length}</span>
        </div>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`w-full p-5 rounded-3xl flex items-center justify-between border-2 transition-all ${
              task.completed ? 'border-green-100 bg-green-50/50' : 'border-gray-50 bg-gray-50/30'
            }`}
          >
            <div className="flex items-center space-x-4">
               <div className={`p-3 rounded-2xl ${task.completed ? 'bg-white text-[#1E8449]' : 'bg-gray-100 text-gray-400'}`}>
                  {task.icon === 'water' && <Droplets size={20} />}
                  {task.icon === 'walk' && <Footprints size={20} />}
                  {task.icon === 'meal' && <Salad size={20} />}
                  {task.icon === 'sleep' && <CheckCircle2 size={20} />}
               </div>
               <span className={`font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                 {task.title}
               </span>
            </div>
            {task.completed ? (
              <CheckCircle2 className="text-[#1E8449]" size={28} />
            ) : (
              <Circle className="text-gray-300" size={28} />
            )}
          </button>
        ))}
      </div>

      {completedCount === tasks.length && (
        <div className="mt-8 bg-[#F39C12] text-white p-6 rounded-3xl text-center shadow-lg animate-bounce">
          <p className="font-bold text-lg">Incrível! Meta concluída! 🚀</p>
        </div>
      )}
    </div>
  );
};

export default DailyPlanScreen;
