

import React, { useState, useEffect, useCallback } from 'react';
import { generateExamProblems, generateExplanation } from '../services/geminiService';
import type { QuizProblem } from '../types';
import { CheckCircleIcon, XCircleIcon, AcademicCapIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';
import ResultEffects from './ResultEffects';

interface ExamFlowProps {
  onReturnToMenu: () => void;
}

type ExamStage = 'setup' | 'loading' | 'active' | 'loading_results' | 'results';

const EXAM_DURATION = 45; // minutes
const EXAM_PROBLEMS = 25; // number of problems

const LoadingSpinner: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="flex flex-col justify-center items-center h-64 gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-500"></div>
          <p className="text-slate-600 font-semibold">{t('loadingExam')}</p>
        </div>
    );
};

const ExamFlow: React.FC<ExamFlowProps> = ({ onReturnToMenu }) => {
    const { t, language } = useLanguage();
    const [stage, setStage] = useState<ExamStage>('setup');
    const [problems, setProblems] = useState<QuizProblem[]>([]);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);

    const startExam = useCallback(async () => {
        setStage('loading');
        try {
            // FIX: Pass the 'language' argument to 'generateExamProblems' as required by its definition.
            const newProblems = await generateExamProblems(EXAM_PROBLEMS, language);
            setProblems(newProblems);
            setUserAnswers({});
            setCurrentIndex(0);
            setTimeLeft(EXAM_DURATION * 60);
            setStage('active');
        } catch (error) {
            console.error("Failed to start exam:", error);
            setStage('setup');
            // Add user-facing error message here
        }
    }, [language]);

    const submitExam = useCallback(async () => {
        setStage('loading_results');

        const finalProblemsPromises = problems.map(async (p, index) => {
            const userAnswer = userAnswers[index] || '';
            const userAnswerNormalized = userAnswer.replace(',', '.').trim();
            const correctAnswerNormalized = String(p.answer).replace(',', '.');
            const isCorrect = userAnswerNormalized === correctAnswerNormalized;

            let explanation: string | undefined = undefined;
            if (!isCorrect && userAnswer.trim() !== '') {
                try {
                    explanation = await generateExplanation(p.question, userAnswer, p.answer, language);
                } catch (error) {
                    console.error("Failed to generate explanation for a problem", error);
                    explanation = t('errorCreateExplanation');
                }
            }
            
            return {
                ...p,
                userAnswer,
                isCorrect,
                explanation,
            };
        });

        const finalProblems = await Promise.all(finalProblemsPromises);
        setProblems(finalProblems);
        setStage('results');
    }, [problems, userAnswers, language, t]);

    useEffect(() => {
        if (stage !== 'active' || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [stage, timeLeft]);

    useEffect(() => {
        if (stage === 'active' && timeLeft <= 0) {
            submitExam();
        }
    }, [stage, timeLeft, submitExam]);


    const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserAnswers(prev => ({...prev, [currentIndex]: e.target.value}));
    };

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    if (stage === 'setup') {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-lg animate-fade-in-up text-center">
                <AcademicCapIcon className="w-24 h-24 mx-auto text-amber-500" />
                <h2 className="text-3xl font-bold text-slate-800 mt-4 mb-2">{t('examReadyTitle')}</h2>
                <p className="text-slate-600 text-lg mb-6">{t('examReadySubtitle')}</p>
                <div className="bg-slate-100 p-4 rounded-lg text-left mb-8 space-y-2">
                    <p><strong>{t('durationLabel')}:</strong> {t('durationMinutes', { minutes: EXAM_DURATION })}</p>
                    <p><strong>{t('problemCountLabel')}:</strong> {EXAM_PROBLEMS}</p>
                    <p><strong>{t('topicsLabel')}:</strong> {t('topicsAll')}</p>
                </div>
                <button 
                    onClick={startExam}
                    className="w-full text-xl font-bold bg-amber-500 text-white px-8 py-4 rounded-lg shadow-md hover:bg-amber-600 transition-all">
                    {t('startExamButton')}
                </button>
                 <div className="mt-6">
                    <button onClick={onReturnToMenu} className="text-slate-600 hover:text-blue-600 font-semibold transition-colors">&larr; {t('backToMenu')}</button>
                </div>
            </div>
        );
    }
    
    if (stage === 'loading') {
        return <div className="bg-white p-8 rounded-2xl shadow-lg"><LoadingSpinner /></div>;
    }

    if (stage === 'loading_results') {
        return (
             <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex flex-col justify-center items-center h-64 gap-4">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-500"></div>
                    <p className="text-slate-600 font-semibold">{t('loadingResults')}</p>
                </div>
            </div>
        );
    }

    if (stage === 'active' && problems.length > 0) {
        const currentProblem = problems[currentIndex];
        return (
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-700">{t('questionLabel', { current: currentIndex + 1, total: problems.length })}</h3>
                    <div className={`text-2xl font-bold p-2 rounded-lg ${timeLeft <= 60 ? 'text-red-600 animate-pulse' : 'text-slate-800'}`}>{formatTime(timeLeft)}</div>
                </div>
                <div className="text-center">
                  <p className="text-4xl sm:text-5xl font-extrabold text-slate-800 bg-slate-100 p-6 rounded-lg mb-6 min-h-[140px] flex items-center justify-center">
                    {currentProblem.question}
                  </p>
                  <input
                    type="text"
                    value={userAnswers[currentIndex] || ''}
                    onChange={handleAnswerChange}
                    placeholder={t('answerPlaceholder')}
                    className="text-2xl text-center w-full max-w-xs mx-auto px-4 py-3 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    autoFocus
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (currentIndex < problems.length - 1) setCurrentIndex(p => p + 1); else submitExam(); }}}
                  />
                </div>
                <div className="flex justify-between mt-8">
                    <div>
                        <button 
                            onClick={() => setCurrentIndex(p => Math.max(0, p - 1))} 
                            disabled={currentIndex === 0} 
                            className="px-6 py-2 bg-slate-200 rounded-lg font-semibold hover:bg-slate-300 disabled:opacity-50"
                        >
                            {t('prevQuestionButton')}
                        </button>
                        <button 
                            onClick={() => setCurrentIndex(p => Math.min(problems.length - 1, p + 1))} 
                            disabled={currentIndex === problems.length - 1}
                            className="ml-4 px-6 py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 disabled:opacity-50"
                        >
                            {t('nextQuestionButton')}
                        </button>
                    </div>
                    <button 
                        onClick={submitExam} 
                        className="px-6 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600"
                    >
                        {t('submitButton')}
                    </button>
                </div>
            </div>
        );
    }

    if (stage === 'results') {
        const correctCount = problems.filter(p => p.isCorrect).length;
        const scorePercentage = problems.length > 0 ? (correctCount / problems.length) * 100 : 0;
        const score = Math.round((correctCount / problems.length) * 10);
        
        let resultMessage = t('answeredCorrectlyCount', { correctCount, total: problems.length });
        if (scorePercentage >= 70) {
            resultMessage = t('greatJobMessage');
        } else if (scorePercentage < 60) {
            resultMessage = t('encouragementMessage');
        }

        return (
             <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full animate-fade-in-up relative">
                <ResultEffects scorePercentage={scorePercentage} />
                <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">{t('examResultsTitle')}</h2>
                <div className="text-center bg-amber-50 p-6 rounded-lg mb-6">
                    <p className="text-xl text-slate-700">{t('yourScoreLabel')}</p>
                    <p className="text-6xl font-extrabold text-amber-600 my-2">{score}/10</p>
                    <p className="text-lg text-slate-600">{resultMessage}</p>
                </div>
                <div className="max-h-96 overflow-y-auto pr-2">
                   {problems.map((p, index) => (
                       <div key={index} className={`p-4 rounded-lg mb-3 border-l-4 ${p.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                           <p className="font-bold text-slate-800 mb-2">{t('questionLabel', { current: index + 1, total: problems.length })}: {p.question}</p>
                           <div className="flex items-center gap-2">
                               {p.isCorrect ? <CheckCircleIcon className="w-6 h-6 text-green-600" /> : <XCircleIcon className="w-6 h-6 text-red-600" />}
                               <p className={p.isCorrect ? 'text-green-800' : 'text-red-800'}>
                                   {t('yourAnswerLabel')}: <span className="font-semibold">{p.userAnswer || t('notAnswered')}</span>
                               </p>
                           </div>
                           {!p.isCorrect && (
                            <>
                                <p className="text-slate-700 mt-1">{t('correctAnswer')}: <span className="font-bold">{p.answer}</span></p>
                                {p.explanation && <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-slate-800 text-left">
                                    <p><strong className="font-bold">{t('explanationLabel')}:</strong> {p.explanation}</p>
                                </div>}
                            </>
                           )}
                       </div>
                   ))}
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button onClick={startExam} className="flex-1 text-lg font-bold bg-amber-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-amber-600 transition-all">{t('retryButton')}</button>
                    <button onClick={onReturnToMenu} className="flex-1 text-lg font-bold bg-slate-100 text-slate-800 px-6 py-3 rounded-lg shadow-sm hover:bg-slate-200 transition-all border border-slate-300">{t('backToMenu')}</button>
                </div>
             </div>
        )
    }

    return null;
}

export default ExamFlow;