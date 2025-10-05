import React, { useState, useEffect, useCallback } from 'react';
import { generateQuizProblems, generateExamProblems, generateExplanation } from '../services/geminiService';
import type { TopicKey, QuizProblem, TestResult } from '../types';
import { TOPIC_KEYS } from '../types';
import { CheckCircleIcon, XCircleIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';
import ResultEffects from './ResultEffects';

interface QuizFlowProps {
  onReturnToMenu: () => void;
}

type QuizStage = 'setup' | 'loading' | 'active' | 'loading_results' | 'results';

const DURATION_OPTIONS = [
    { label: '15 phút', value: 15, problems: 10 },
    { label: '30 phút', value: 30, problems: 20 },
    { label: '45 phút', value: 45, problems: 30 },
];

const QuizFlow: React.FC<QuizFlowProps> = ({ onReturnToMenu }) => {
    const { t, language } = useLanguage();
    const [stage, setStage] = useState<QuizStage>('setup');
    const [selectedTopicKeys, setSelectedTopicKeys] = useState<TopicKey[]>([]);
    const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
    const [problems, setProblems] = useState<QuizProblem[]>([]);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);

    const isFullExam = selectedTopicKeys.length > 0 && selectedTopicKeys.length === TOPIC_KEYS.length;

    const handleTopicToggle = (topicKey: TopicKey) => {
        setSelectedTopicKeys(prev => 
            prev.includes(topicKey) ? prev.filter(t => t !== topicKey) : [...prev, topicKey]
        );
    };

    const saveResult = useCallback((finalProblems: QuizProblem[]) => {
        const correctCount = finalProblems.filter(p => p.isCorrect).length;
        const newResult: TestResult = {
            id: new Date().toISOString() + Math.random(),
            date: new Date().toISOString(),
            score: correctCount,
            total: finalProblems.length,
            topics: selectedTopicKeys.map(key => t(`topic_${key}`)),
            isExam: isFullExam,
        };
        try {
            const history = localStorage.getItem('mathAppTestHistory');
            const parsedHistory: TestResult[] = history ? JSON.parse(history) : [];
            parsedHistory.push(newResult);
            localStorage.setItem('mathAppTestHistory', JSON.stringify(parsedHistory));
        } catch (e) {
            console.error("Failed to save test result", e);
        }
    }, [isFullExam, selectedTopicKeys, t]);

    const startTest = useCallback(async () => {
        if (selectedTopicKeys.length === 0 || !selectedDuration) return;

        setStage('loading');
        const problemCount = DURATION_OPTIONS.find(d => d.value === selectedDuration)?.problems || 10;
        
        try {
            const newProblems = isFullExam 
                ? await generateExamProblems(problemCount, language)
                : await generateQuizProblems(selectedTopicKeys, problemCount, language);

            setProblems(newProblems);
            setUserAnswers({});
            setCurrentIndex(0);
            setTimeLeft(selectedDuration * 60);
            setStage('active');
        } catch (error) {
            console.error("Failed to start quiz:", error);
            setStage('setup');
        }
    }, [selectedTopicKeys, selectedDuration, isFullExam, language]);

    const submitTest = useCallback(async () => {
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
        saveResult(finalProblems);
        setStage('results');
    }, [problems, userAnswers, language, t, saveResult]);

    useEffect(() => {
        if (stage !== 'active' || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [stage, timeLeft]);

    useEffect(() => {
        if (stage === 'active' && timeLeft <= 0) {
            submitTest();
        }
    }, [stage, timeLeft, submitTest]);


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
            <div className="bg-white p-8 rounded-2xl shadow-lg animate-fade-in-up">
                <h2 className="text-3xl font-bold text-slate-800 mb-2 text-center">{isFullExam ? t('setupExamTitle') : t('setupQuizTitle')}</h2>
                <p className="text-slate-500 mb-6 text-center">{isFullExam ? t('setupExamSubtitle') : t('setupQuizSubtitle')}</p>

                <div className="mb-6">
                    <h3 className="text-xl font-semibold text-slate-700 mb-3">{t('selectTopics')}</h3>
                    <div className="flex gap-2 mb-3">
                        <button
                            onClick={() => setSelectedTopicKeys([...TOPIC_KEYS])}
                            className="px-3 py-1 text-sm bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                        >
                            {t('selectAll')}
                        </button>
                        <button
                            onClick={() => setSelectedTopicKeys([])}
                            className="px-3 py-1 text-sm bg-slate-200 text-slate-700 rounded-full hover:bg-slate-300 transition-colors"
                        >
                            {t('unselectAll')}
                        </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {TOPIC_KEYS.map(topicKey => (
                            <label key={topicKey} className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-colors ${selectedTopicKeys.includes(topicKey) ? 'bg-blue-100 border-blue-500' : 'bg-slate-50 border-slate-200'}`}>
                                <input type="checkbox" checked={selectedTopicKeys.includes(topicKey)} onChange={() => handleTopicToggle(topicKey)} className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
                                <span className="font-medium text-slate-800">{t(`topic_${topicKey}`)}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div className="mb-8">
                    <h3 className="text-xl font-semibold text-slate-700 mb-3">{t('selectDuration')}</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                       {DURATION_OPTIONS.map(opt => (
                           <label key={opt.value} className={`flex-1 p-3 rounded-lg border-2 cursor-pointer transition-colors text-center ${selectedDuration === opt.value ? 'bg-blue-100 border-blue-500' : 'bg-slate-50 border-slate-200'}`}>
                               <input type="radio" name="duration" value={opt.value} checked={selectedDuration === opt.value} onChange={() => setSelectedDuration(opt.value)} className="sr-only"/>
                               <span className="font-bold text-slate-800 text-lg">{t('durationMinutes', {minutes: opt.value})}</span>
                               <p className="text-sm text-slate-500">{t('durationProblems', {count: opt.problems})}</p>
                           </label>
                       ))}
                    </div>
                </div>
                <button 
                    onClick={startTest}
                    disabled={selectedTopicKeys.length === 0 || !selectedDuration}
                    className={`w-full text-xl font-bold text-white px-8 py-4 rounded-lg shadow-md transition-all disabled:bg-slate-300 disabled:cursor-not-allowed ${isFullExam ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-500 hover:bg-blue-600'}`}>
                    {isFullExam ? t('startExamButton') : t('startQuizButton')}
                </button>
                 <div className="mt-6 text-center">
                    <button onClick={onReturnToMenu} className="text-slate-600 hover:text-blue-600 font-semibold transition-colors">&larr; {t('backToMenu')}</button>
                </div>
            </div>
        );
    }
    
    if (stage === 'loading') {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex flex-col justify-center items-center h-64 gap-4">
                    <div className={`animate-spin rounded-full h-16 w-16 border-b-4 ${isFullExam ? 'border-amber-500' : 'border-blue-500'}`}></div>
                    <p className="text-slate-600 font-semibold">{isFullExam ? t('loadingExam') : t('loadingQuiz')}</p>
                </div>
            </div>
        );
    }

    if (stage === 'loading_results') {
        return (
             <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex flex-col justify-center items-center h-64 gap-4">
                    <div className={`animate-spin rounded-full h-16 w-16 border-b-4 ${isFullExam ? 'border-amber-500' : 'border-blue-500'}`}></div>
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
                    <h3 className="text-xl font-bold text-slate-700">{t('questionLabel', {current: currentIndex + 1, total: problems.length})}</h3>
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
                    className={`text-2xl text-center w-full max-w-xs mx-auto px-4 py-3 border-2 border-slate-300 rounded-lg focus:ring-2 transition-colors ${isFullExam ? 'focus:ring-amber-500 focus:border-amber-500' : 'focus:ring-blue-500 focus:border-blue-500'}`}
                    autoFocus
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (currentIndex < problems.length - 1) setCurrentIndex(p => p + 1); else submitTest(); }}}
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
                            className={`ml-4 px-6 py-2 text-white rounded-lg font-semibold disabled:opacity-50 ${isFullExam ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-500 hover:bg-blue-600'}`}
                        >
                            {t('nextQuestionButton')}
                        </button>
                    </div>
                    <button 
                        onClick={submitTest} 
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
    
        let resultMessage = t('congratsMessage');
        if (scorePercentage >= 70) {
            resultMessage = t('greatJobMessage');
        } else if (scorePercentage < 60) {
            resultMessage = t('encouragementMessage');
        }

        return (
             <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full animate-fade-in-up relative">
                <ResultEffects scorePercentage={scorePercentage} />
                <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">{isFullExam ? t('examResultsTitle') : t('quizResultsTitle')}</h2>
                <div className={`text-center p-6 rounded-lg mb-6 ${isFullExam ? 'bg-amber-50' : 'bg-blue-50'}`}>
                    <p className="text-xl text-slate-700">{t('youAnsweredCorrectly')}</p>
                    <p className={`text-6xl font-extrabold my-2 ${isFullExam ? 'text-amber-600' : 'text-blue-600'}`}>{correctCount} / {problems.length}</p>
                    <p className="text-lg text-slate-600">{resultMessage}</p>
                </div>
                <div className="max-h-96 overflow-y-auto pr-2">
                   {problems.map((p, index) => (
                       <div key={index} className={`p-4 rounded-lg mb-3 border-l-4 ${p.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                           <p className="font-bold text-slate-800 mb-2">{t('questionLabel', {current: index + 1, total: problems.length})}: {p.question}</p>
                           <div className="flex items-center gap-2">
                               {p.isCorrect ? <CheckCircleIcon className="w-6 h-6 text-green-600" /> : <XCircleIcon className="w-6 h-6 text-red-600" />}
                               <p className={p.isCorrect ? 'text-green-800' : 'text-red-800'}>
                                   {t('yourAnswer')}: <span className="font-semibold">{p.userAnswer || t('notAnswered')}</span>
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
                    <button onClick={() => setStage('setup')} className={`flex-1 text-lg font-bold text-white px-6 py-3 rounded-lg shadow-md transition-all ${isFullExam ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-500 hover:bg-blue-600'}`}>{t('tryAnotherButton')}</button>
                    <button onClick={onReturnToMenu} className="flex-1 text-lg font-bold bg-slate-100 text-slate-800 px-6 py-3 rounded-lg shadow-sm hover:bg-slate-200 transition-all border border-slate-300">{t('backToMenu')}</button>
                </div>
             </div>
        )
    }

    return null;
}

export default QuizFlow;