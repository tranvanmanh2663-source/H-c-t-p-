import React, { useState, useEffect } from 'react';
import type { TestResult } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HistoryProps {
    onReturn: () => void;
}

const History: React.FC<HistoryProps> = ({ onReturn }) => {
    const { t, language } = useLanguage();
    const [testHistory, setTestHistory] = useState<TestResult[]>([]);
    const [activeTab, setActiveTab] = useState<'tests' | 'activity'>('tests');

    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem('mathAppTestHistory');
            if (storedHistory) {
                setTestHistory(JSON.parse(storedHistory));
            }
        } catch (e) {
            console.error("Failed to parse history from localStorage", e);
        }
    }, []);

    const formatDate = (isoString: string) => {
        return new Date(isoString).toLocaleString(language, {
            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    }

    return (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full animate-fade-in-up">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">{t('historyTitle')}</h2>
            
            <div className="flex justify-center border-b border-slate-200 mb-6">
                <button 
                    onClick={() => setActiveTab('tests')}
                    className={`px-6 py-2 font-semibold text-lg transition-colors ${activeTab === 'tests' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
                >
                    {t('testHistory')}
                </button>
                <button 
                    onClick={() => setActiveTab('activity')}
                    className={`px-6 py-2 font-semibold text-lg transition-colors ${activeTab === 'activity' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
                >
                    {t('activityHistory')}
                </button>
            </div>

            <div className="max-h-96 overflow-y-auto pr-2">
                {activeTab === 'tests' && (
                    testHistory.length > 0 ? (
                        <div className="space-y-4">
                            {testHistory.slice().reverse().map(result => (
                                <div key={result.id} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="font-bold text-slate-700">{result.isExam ? t('exam') : t('quiz')}</p>
                                        <p className="font-bold text-lg text-blue-600">{result.score}/{result.total}</p>
                                    </div>
                                    <p className="text-sm text-slate-500">{formatDate(result.date)}</p>
                                    <p className="text-sm text-slate-600 mt-1">{t('topics')}: {result.topics.join(', ')}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-slate-500 py-8">{t('noTestHistory')}</p>
                    )
                )}
                {activeTab === 'activity' && (
                    <div className="text-center text-slate-500 py-8">
                        <p>{t('activityHistoryComingSoon')}</p>
                    </div>
                )}
            </div>

            <div className="mt-8 text-center">
                <button onClick={onReturn} className="text-slate-600 hover:text-blue-600 font-semibold transition-colors">
                    &larr; {t('backToSettings')}
                </button>
            </div>
        </div>
    );
};

export default History;
