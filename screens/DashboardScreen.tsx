
import React, { useEffect, useState } from 'react';
import { Droplet, Utensils, Zap, BarChart3, Bell } from 'lucide-react';
import { UserData, Screen } from '../types';
import { GoogleGenAI } from "@google/genai";

interface DashboardScreenProps {
  userData: UserData;
  onNavigate: (screen: Screen) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ userData, onNavigate }) => {
  const [quote, setQuote] = useState("Você é mais forte do que imagina.");

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Crie uma frase curta e motivadora de emagrecimento para hoje em português. Seja empático.",
        });
        if (response.text) setQuote(response.text.replace(/"/g, ''));
      } catch (e) {
        console.error("Gemini failed", e);
      }
    };
    fetchQuote();
  }, []);

  return (
    <div className="p-6 bg-[#F2F2F2] min-h-full">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Bom dia,</h2>
          <h1 className="text-2xl font-bold text-gray-800">{userData.name}! 👋</h1>
        </div>
        <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-gray-400">
          <Bell size={20} />
        </button>
      </header>

      {/* Main Goal Card */}
      <div className="bg-[#1E8449] rounded-3xl p-6 text-white mb-8 shadow-xl shadow-green-900/10 relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-green-200 text-xs font-bold uppercase tracking-widest">Seu Progresso</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold">{userData.currentWeight}</span>
              <span className="text-green-200">/ {userData.targetWeight} kg</span>
            </div>
          </div>
          <div className="relative w-20 h-20 flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-green-800 opacity-20" />
                <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white" strokeDasharray={213} strokeDashoffset={213 - (213 * 0.4)} />
             </svg>
             <span className="absolute text-sm font-bold">40%</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-xl"></div>
      </div>

      {/* Motivational Card */}
      <div className="bg-white rounded-3xl p-5 mb-8 border border-gray-100 shadow-sm italic text-gray-600 text-sm flex items-start space-x-3">
        <span className="text-2xl">✨</span>
        <p>"{quote}"</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('DAILY_PLAN')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-3 active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
            <Droplet />
          </div>
          <span className="font-bold text-gray-700 text-sm">Beber Água</span>
        </button>

        <button 
          onClick={() => onNavigate('DAILY_PLAN')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-3 active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
            <Utensils />
          </div>
          <span className="font-bold text-gray-700 text-sm">Alimentação</span>
        </button>

        <button 
          onClick={() => onNavigate('DAILY_PLAN')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-3 active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center">
            <Zap />
          </div>
          <span className="font-bold text-gray-700 text-sm">Exercício</span>
        </button>

        <button 
          onClick={() => onNavigate('PROGRESS')}
          className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-3 active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
            <BarChart3 />
          </div>
          <span className="font-bold text-gray-700 text-sm">Ver Status</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardScreen;
