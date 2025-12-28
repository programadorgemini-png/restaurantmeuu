
import React from 'react';
import { Home, ClipboardList, TrendingUp, Heart, User } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  activeTab: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onNavigate }) => {
  const tabs = [
    { id: 'DASHBOARD', icon: Home, label: 'Início' },
    { id: 'DAILY_PLAN', icon: ClipboardList, label: 'Plano' },
    { id: 'PROGRESS', icon: TrendingUp, label: 'Foco' },
    { id: 'MOTIVATION', icon: Heart, label: 'Vibe' },
    { id: 'PROFILE', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="h-20 bg-white border-t border-gray-100 flex items-center justify-around px-4 pb-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id as Screen)}
          className={`flex flex-col items-center justify-center space-y-1 transition-all ${
            activeTab === tab.id ? 'text-[#1E8449]' : 'text-gray-400'
          }`}
        >
          <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
