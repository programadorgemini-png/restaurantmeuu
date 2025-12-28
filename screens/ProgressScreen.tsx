
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Award, Medal, Trophy, Star } from 'lucide-react';
import { UserData } from '../types';

const data = [
  { day: 'Seg', peso: 72 },
  { day: 'Ter', peso: 71.8 },
  { day: 'Qua', peso: 71.2 },
  { day: 'Qui', peso: 71.5 },
  { day: 'Sex', peso: 70.8 },
  { day: 'Sab', peso: 70.4 },
  { day: 'Dom', peso: 70.1 },
];

const ProgressScreen: React.FC<{ userData: UserData }> = ({ userData }) => {
  return (
    <div className="p-6 bg-white min-h-full pb-20">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Seu Progresso</h1>

      {/* Graph Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-gray-700">Perda de Peso</span>
          <span className="text-xs text-[#1E8449] bg-green-50 px-3 py-1 rounded-full font-bold">-1.9kg esta semana</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPeso" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2ECC71" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2ECC71" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
              <Tooltip />
              <Area type="monotone" dataKey="peso" stroke="#2ECC71" strokeWidth={3} fillOpacity={1} fill="url(#colorPeso)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Before & After Placeholder */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="relative aspect-[3/4] bg-gray-100 rounded-3xl overflow-hidden border border-gray-100">
           <img src="https://picsum.photos/id/10/300/400" alt="Antes" className="w-full h-full object-cover grayscale" />
           <span className="absolute bottom-3 left-3 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-md">DIA 1</span>
        </div>
        <div className="relative aspect-[3/4] bg-gray-100 rounded-3xl overflow-hidden border-2 border-[#1E8449]">
           <img src="https://picsum.photos/id/20/300/400" alt="Agora" className="w-full h-full object-cover" />
           <span className="absolute bottom-3 left-3 bg-[#1E8449] text-white text-[10px] px-2 py-1 rounded-full">HOJE</span>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="font-bold text-gray-800 mb-4">Conquistas</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
           {[
             { label: '5 Dias', icon: Award, color: 'text-orange-500', bg: 'bg-orange-50' },
             { label: 'Hidratado', icon: Medal, color: 'text-blue-500', bg: 'bg-blue-50' },
             { label: 'Meta Peso', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
             { label: 'Madrugador', icon: Star, color: 'text-purple-500', bg: 'bg-purple-50' },
           ].map((a, i) => (
             <div key={i} className="flex-shrink-0 flex flex-col items-center space-y-2">
                <div className={`w-16 h-16 ${a.bg} ${a.color} rounded-2xl flex items-center justify-center shadow-sm`}>
                   <a.icon size={32} />
                </div>
                <span className="text-[10px] font-bold text-gray-500 uppercase">{a.label}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressScreen;
