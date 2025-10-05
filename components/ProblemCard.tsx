import React from 'react';
import type { MathProblem, TopicKey, Feedback } from '../types';
import FeedbackIndicator from './FeedbackIndicator';
import { LightbulbIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface ProblemCardProps {
  topicKey: TopicKey;
  problem: MathProblem | null;
  isLoading: boolean;
  userAnswer: string;
  onAnswerChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  feedback: Feedback;
  onNextProblem: () => void;
  incorrectAttempts: number;
  onGetHint: () => void;
  hint: string | null;
  isHintLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-32">
    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
  </div>
);

const ProblemCard: React.FC<ProblemCardProps> = ({
  topicKey,
  problem,
  isLoading,
  userAnswer,
  onAnswerChange,
  onSubmit,
  feedback,
  onNextProblem,
  incorrectAttempts,
  onGetHint,
  hint,
  isHintLoading,
}) => {
  const { t } = useLanguage();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAnswer.trim() !== '' && feedback !== 'correct') {
      onSubmit();
    } else if (feedback === 'correct') {
      onNextProblem();
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full">
      <h3 className="text-center text-2xl font-bold text-slate-700 mb-6">{t('topicLabel')}: {t(`topic_${topicKey}`)}</h3>

      {isLoading && <LoadingSpinner />}
      
      {problem && !isLoading && (
        <div className="text-center animate-fade-in-up">
          <p className="text-4xl sm:text-5xl font-extrabold text-slate-800 bg-slate-100 p-6 rounded-lg mb-6">
            {problem.question}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-center justify-center">
            <input
              type="text"
              value={userAnswer}
              onChange={onAnswerChange}
              placeholder={t('answerPlaceholder')}
              disabled={feedback === 'correct'}
              className="text-2xl text-center w-full sm:w-64 px-4 py-3 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              autoFocus
            />
            {feedback !== 'correct' ? (
              <button 
                type="submit"
                disabled={!userAnswer.trim()}
                className="w-full sm:w-auto text-xl font-bold bg-blue-500 text-white px-8 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-all disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                {t('checkButton')}
              </button>
            ) : (
              <button 
                type="submit"
                className="w-full sm:w-auto text-xl font-bold bg-green-500 text-white px-8 py-3 rounded-lg shadow-md hover:bg-green-600 transition-all"
              >
                {t('nextProblemButton')}
              </button>
            )}
          </form>

          {feedback && <FeedbackIndicator feedback={feedback} />}

          {incorrectAttempts >= 1 && feedback !== 'correct' && !hint && (
            <div className="mt-6 text-center">
                <button 
                    onClick={onGetHint}
                    disabled={isHintLoading}
                    className="flex items-center gap-2 mx-auto px-4 py-2 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded-lg hover:bg-yellow-200 transition-colors disabled:opacity-50"
                >
                    <LightbulbIcon className="w-5 h-5"/>
                    {isHintLoading ? t('gettingHint') : t('getHintButton')}
                </button>
            </div>
          )}
          
          {hint && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-900 animate-fade-in-up">
                  <p><strong className="font-bold">{t('hintLabel')}:</strong> {hint}</p>
              </div>
          )}

        </div>
      )}
    </div>
  );
};

export default ProblemCard;
