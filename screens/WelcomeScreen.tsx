
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-between p-8 text-center bg-gradient-to-b from-white to-[#F2F2F2]">
      <div className="mt-12 space-y-6">
        <div className="w-20 h-20 bg-[#2ECC71] rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-green-200">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 leading-tight">
          Vitaly
        </h1>
        <p className="text-xl text-gray-600 font-medium italic">
          “Você não está sozinho. Vamos emagrecer juntos.”
        </p>
      </div>

      <div className="w-full relative">
        <img 
          src="https://picsum.photos/id/1/600/600" 
          alt="Transformação" 
          className="w-full h-64 object-cover rounded-3xl shadow-xl mb-12 grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
      </div>

      <div className="w-full space-y-4 mb-4">
        <button
          onClick={onStart}
          className="w-full bg-[#1E8449] text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-green-900/20 active:scale-[0.98] transition-all"
        >
          Começar Agora
        </button>
        <p className="text-sm text-gray-400">Transforme sua saúde em 30 dias</p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
