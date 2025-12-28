
import React from 'react';
import { Play, HeadphoneOff, Heart, Quote } from 'lucide-react';

const MotivationScreen: React.FC = () => {
  const audios = [
    { title: 'Superando a Fome Emocional', time: '3:45', author: 'Dr. Lucas' },
    { title: 'Visualização: Corpo Novo', time: '5:20', author: 'Ana Vitaly' },
    { title: 'Afirmações de Autoestima', time: '2:10', author: 'Mindset Zen' },
  ];

  return (
    <div className="p-6 bg-[#F2F2F2] min-h-full pb-20">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Vibe Vitaly</h1>

      {/* Main Quote Card */}
      <div className="bg-white p-8 rounded-[40px] shadow-sm relative mb-8 overflow-hidden text-center">
        <Quote className="text-green-50 absolute top-4 left-4 w-20 h-20 -z-0" />
        <div className="relative z-10 space-y-4">
          <p className="text-xl text-gray-700 font-medium leading-relaxed italic">
            "A constância vence a intensidade todos os dias. Apenas não pare."
          </p>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-px bg-gray-200"></div>
            <Heart className="text-red-400" size={16} fill="currentColor" />
            <div className="w-8 h-px bg-gray-200"></div>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-gray-800 mb-4">Áudios Motivacionais</h3>
      <div className="space-y-4">
        {audios.map((audio, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl flex items-center justify-between border border-gray-50 shadow-sm active:scale-95 transition-all cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#1E8449] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-900/10">
                <Play size={20} fill="currentColor" />
              </div>
              <div>
                <span className="block font-bold text-gray-800 text-sm leading-tight">{audio.title}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{audio.author} • {audio.time}</span>
              </div>
            </div>
            <HeadphoneOff size={16} className="text-gray-300" />
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-[#1E8449] rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-bold mb-1">Dica de Especialista</h4>
          <p className="text-xs text-green-100 opacity-90">Ao sentir vontade de comer por tédio, beba um copo d'água e espere 5 minutos. 90% das vezes a vontade passa.</p>
        </div>
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default MotivationScreen;
