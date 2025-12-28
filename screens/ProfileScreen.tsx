
import React from 'react';
import { User, Settings, LogOut, ChevronRight, Edit3, RotateCcw } from 'lucide-react';
import { UserData } from '../types';

interface ProfileScreenProps {
  userData: UserData;
  onReset: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userData, onReset }) => {
  return (
    <div className="p-6 bg-white min-h-full pb-20">
      <div className="flex flex-col items-center mb-10">
        <div className="relative">
          <div className="w-32 h-32 bg-[#F2F2F2] rounded-[48px] overflow-hidden border-4 border-white shadow-xl">
             <img src="https://picsum.photos/id/64/300/300" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#1E8449] rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-lg">
            <Edit3 size={16} />
          </button>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-gray-800">{userData.name}</h2>
        <span className="text-sm text-gray-400 font-medium">No plano há 15 dias</span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-[#F2F2F2] p-4 rounded-3xl text-center">
          <span className="block text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Peso Atual</span>
          <span className="text-xl font-bold text-gray-700">{userData.currentWeight}kg</span>
        </div>
        <div className="bg-[#F2F2F2] p-4 rounded-3xl text-center">
          <span className="block text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Meta</span>
          <span className="text-xl font-bold text-[#1E8449]">{userData.targetWeight}kg</span>
        </div>
      </div>

      <div className="space-y-3">
        {[
          { icon: Settings, label: 'Editar objetivo', sub: 'Mude sua meta de peso' },
          { icon: RotateCcw, label: 'Recomeçar plano', sub: 'Resetar progresso atual', onClick: onReset },
        ].map((item, i) => (
          <button
            key={i}
            onClick={item.onClick}
            className="w-full p-5 bg-white border border-gray-100 rounded-3xl flex items-center justify-between active:scale-95 transition-all shadow-sm"
          >
            <div className="flex items-center space-x-4">
               <div className="p-3 bg-gray-50 text-gray-400 rounded-2xl">
                 <item.icon size={20} />
               </div>
               <div className="text-left">
                  <span className="block font-bold text-gray-700 text-sm">{item.label}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{item.sub}</span>
               </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        ))}
      </div>

      <button
        onClick={onReset}
        className="w-full mt-10 p-5 rounded-3xl border border-red-50 flex items-center justify-center space-x-2 text-red-400 font-bold hover:bg-red-50 transition-colors"
      >
        <LogOut size={20} />
        <span>Sair da conta</span>
      </button>
    </div>
  );
};

export default ProfileScreen;
