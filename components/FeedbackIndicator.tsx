import React from 'react';
import type { Feedback } from '../types';
import { CheckCircleIcon, XCircleIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface FeedbackIndicatorProps {
  feedback: Feedback;
}

const FeedbackIndicator: React.FC<FeedbackIndicatorProps> = ({ feedback }) => {
  const { t } = useLanguage();
  if (!feedback) return null;

  const isCorrect = feedback === 'correct';
  const config = {
    bgColor: isCorrect ? 'bg-green-100' : 'bg-red-100',
    textColor: isCorrect ? 'text-green-800' : 'text-red-800',
    Icon: isCorrect ? CheckCircleIcon : XCircleIcon,
    text: isCorrect ? t('feedbackCorrect') : t('feedbackIncorrect'),
  };

  return (
    <div className={`mt-6 flex items-center justify-center gap-3 p-3 rounded-lg ${config.bgColor} ${config.textColor} animate-fade-in-up`}>
      <config.Icon className={`w-8 h-8 ${isCorrect ? 'animate-pop' : ''}`} />
      <span className="text-lg font-bold">{config.text}</span>
    </div>
  );
};

export default FeedbackIndicator;
