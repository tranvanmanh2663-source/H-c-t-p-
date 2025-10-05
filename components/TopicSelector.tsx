import React from 'react';
import { TopicKey, TOPIC_KEYS } from '../types';
import { PlusIcon, MinusIcon, XIcon, DivideIcon, PuzzleIcon, FractionIcon, DecimalIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface TopicSelectorProps {
  onSelectTopic: (topic: TopicKey) => void;
  onReturnToMenu: () => void;
}

const topicDetails: Record<TopicKey, { icon: React.ReactNode; color: string }> = {
  'ADDITION': { icon: <PlusIcon />, color: 'bg-green-500 hover:bg-green-600' },
  'SUBTRACTION': { icon: <MinusIcon />, color: 'bg-red-500 hover:bg-red-600' },
  'MULTIPLICATION': { icon: <XIcon />, color: 'bg-blue-500 hover:bg-blue-600' },
  'DIVISION': { icon: <DivideIcon />, color: 'bg-yellow-500 hover:bg-yellow-600' },
  'PUZZLE': { icon: <PuzzleIcon />, color: 'bg-purple-500 hover:bg-purple-600' },
  'FRACTION': { icon: <FractionIcon />, color: 'bg-orange-500 hover:bg-orange-600' },
  'DECIMAL': { icon: <DecimalIcon />, color: 'bg-cyan-500 hover:bg-cyan-600' },
};

const TopicSelector: React.FC<TopicSelectorProps> = ({ onSelectTopic, onReturnToMenu }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg text-center animate-fade-in-up">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">{t('selectTopicTitle')}</h2>
      <p className="text-slate-500 mb-8">{t('selectTopicSubtitle')}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPIC_KEYS.map((topicKey) => (
          <button
            key={topicKey}
            onClick={() => onSelectTopic(topicKey)}
            className={`${topicDetails[topicKey].color} text-white font-bold py-6 px-4 rounded-xl shadow-md transform hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-2xl`}
          >
            <div className="w-12 h-12">{topicDetails[topicKey].icon}</div>
            {t(`topic_${topicKey}`)}
          </button>
        ))}
      </div>
       <div className="mt-8">
        <button
          onClick={onReturnToMenu}
          className="text-slate-600 hover:text-blue-600 font-semibold transition-colors"
        >
          &larr; {t('backToMenu')}
        </button>
      </div>
    </div>
  );
};

export default TopicSelector;
