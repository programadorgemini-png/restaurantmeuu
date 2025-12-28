
import React, { useState } from 'react';
import { ChevronRight, Target, Brain, Coffee } from 'lucide-react';
import { UserData } from '../types';

interface QuizScreenProps {
  onFinish: (data: Partial<UserData>) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onFinish }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserData>>({});

  const next = () => {
    if (step < 3) setStep(step + 1);
    else onFinish(formData);
  };

  return (
    <div className="h-full flex flex-col p-6 bg-white">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-[#2ECC71] transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>

      <div className="flex-1">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Qual é sua meta de peso?</h2>
            <div className="space-y-4">
              {[5, 10, 15, 20].map(kg => (
                <button
                  key={kg}
                  onClick={() => setFormData({ ...formData, targetWeight: kg })}
                  className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
                    formData.targetWeight === kg ? 'border-[#1E8449] bg-[#1E8449]/5' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Target className="text-[#1E8449]" />
                    <span className="font-semibold text-gray-700">Perder {kg}kg</span>
                  </div>
                  {formData.targetWeight === kg && <div className="w-3 h-3 rounded-full bg-[#1E8449]"></div>}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Sua maior dificuldade?</h2>
            <div className="space-y-4">
              {['Compulsão Alimentar', 'Falta de Tempo', 'Metabolismo Lento', 'Ansiedade'].map(diff => (
                <button
                  key={diff}
                  onClick={() => setFormData({ ...formData, difficulty: diff })}
                  className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
                    formData.difficulty === diff ? 'border-[#1E8449] bg-[#1E8449]/5' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Brain className="text-[#F39C12]" />
                    <span className="font-semibold text-gray-700">{diff}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Como é sua rotina?</h2>
            <div className="space-y-4">
              {['Sedentária', 'Ativa (3x/semana)', 'Muito Intensa'].map(rot => (
                <button
                  key={rot}
                  onClick={() => setFormData({ ...formData, routine: rot })}
                  className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
                    formData.routine === rot ? 'border-[#1E8449] bg-[#1E8449]/5' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Coffee className="text-[#2ECC71]" />
                    <span className="font-semibold text-gray-700">{rot}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={next}
        className="w-full bg-[#1E8449] text-white font-bold py-5 rounded-2xl flex items-center justify-center space-x-2 shadow-lg active:scale-95 transition-all mt-6"
      >
        <span>Continuar</span>
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default QuizScreen;
