import React from 'react';
import { BookOpenIcon, AcademicCapIcon, TableIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface ModeSelectorProps {
  onSetMode: (mode: 'practice' | 'quiz' | 'tables') => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSetMode }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg text-center animate-fade-in-up">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">{t('modeSelectorTitle')}</h2>
      <p className="text-slate-500 mb-8">{t('modeSelectorSubtitle')}</p>
      <div className="flex flex-wrap gap-6 justify-center">
        <button
          onClick={() => onSetMode('practice')}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-6 px-8 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-2xl w-full sm:w-52"
        >
          <BookOpenIcon className="w-16 h-16" />
          <span>{t('practiceMode')}</span>
        </button>
        <button
          onClick={() => onSetMode('quiz')}
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-6 px-8 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-2xl w-full sm:w-52"
        >
          <AcademicCapIcon className="w-16 h-16" />
          <span>{t('quizMode')}</span>
        </button>
        <button
          onClick={() => onSetMode('tables')}
          className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-6 px-8 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-2xl w-full sm:w-52"
        >
          <TableIcon className="w-16 h-16" />
          <span>{t('tablesMode')}</span>
        </button>
      </div>
    </div>
  );
};

export default ModeSelector;
