import React from 'react';
import { StarIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface ScoreboardProps {
  score: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score }) => {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border border-yellow-300">
      <StarIcon className="w-7 h-7 text-yellow-400" />
      <span className="text-xl font-bold text-slate-700">{t('scoreLabel')}:</span>
      <span className="text-xl font-extrabold text-blue-600 w-16 text-right">{score}</span>
    </div>
  );
};

export default Scoreboard;
