import React, { useState, useCallback, useEffect } from 'react';
import type { MathProblem, TopicKey, Feedback, User } from './types';
import { generateProblem, generateHint } from './services/geminiService';
import TopicSelector from './components/TopicSelector';
import ProblemCard from './components/ProblemCard';
import Scoreboard from './components/Scoreboard';
import { SparklesIcon, BrainIcon, UserCircleIcon, LoginIcon } from './components/Icons';
import ModeSelector from './components/ModeSelector';
import QuizFlow from './components/QuizFlow';
import MultiplicationTable from './components/MultiplicationTable';
import Settings from './components/Settings';
import Login from './components/Login';
import History from './components/History';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Calculator from './components/Calculator';

type AppMode = 'menu' | 'practice' | 'quiz' | 'tables' | 'settings' | 'login' | 'history';

const AppContent: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('menu');
  const [currentTopicKey, setCurrentTopicKey] = useState<TopicKey | null>(null);
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [score, setScore] = useState<number>(0);
  const [incorrectAttempts, setIncorrectAttempts] = useState<number>(0);
  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, setIsHintLoading] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  const { t, language } = useLanguage();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('mathAppUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
    }
  }, []);

  const getNewProblem = useCallback(async (topicKey: TopicKey) => {
    setIsLoading(true);
    setError(null);
    setProblem(null);
    setUserAnswer('');
    setFeedback(null);
    setIncorrectAttempts(0);
    setHint(null);

    try {
      const newProblem = await generateProblem(topicKey, language);
      setProblem(newProblem);
    } catch (err) {
      setError(t('errorCreateProblem'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [language, t]);

  const handleTopicSelect = (topicKey: TopicKey) => {
    setCurrentTopicKey(topicKey);
    setScore(0);
    getNewProblem(topicKey);
  };
  
  const handleNextProblem = () => {
    if (currentTopicKey) {
        getNewProblem(currentTopicKey);
    }
  };

  const checkAnswer = () => {
    if (!problem) return;
    
    const userAnswerNormalized = userAnswer.replace(',', '.').trim();
    const correctAnswerNormalized = String(problem.answer).replace(',', '.');

    if (userAnswerNormalized === correctAnswerNormalized) {
      setFeedback('correct');
      setScore(prev => prev + 10);
    } else {
      setFeedback('incorrect');
      setIncorrectAttempts(prev => prev + 1);
      if (score > 0) {
        setScore(prev => prev - 5);
      }
    }
  };
  
  const handleGetHint = async () => {
      if(!problem) return;
      setIsHintLoading(true);
      setHint(null);
      try {
          const generatedHint = await generateHint(problem.question, language);
          setHint(generatedHint);
      } catch (err) {
          setHint(t('errorCreateHint'));
          console.error(err);
      } finally {
          setIsHintLoading(false);
      }
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('mathAppUser', JSON.stringify(loggedInUser));
    setMode('menu');
  }

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('mathAppUser');
    setMode('menu');
  }

  const resetToMenu = () => {
    setMode('menu');
    setCurrentTopicKey(null);
  };

  const renderContent = () => {
    switch(mode) {
      case 'login':
        return <Login onLoginSuccess={handleLogin} onReturnToMenu={resetToMenu} />;
      case 'settings':
        return <Settings user={user} onLogout={handleLogout} onNavigate={setMode} onReturnToMenu={resetToMenu} />;
      case 'history':
        return <History onReturn={() => setMode('settings')} />;
      case 'menu':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2">
              <Calculator />
            </div>
            <div className="lg:col-span-3">
              <ModeSelector onSetMode={setMode} />
            </div>
          </div>
        );
      case 'quiz':
        return <QuizFlow onReturnToMenu={resetToMenu} />;
      case 'tables':
        return <MultiplicationTable onReturnToMenu={resetToMenu} />;
      case 'practice':
        if (!currentTopicKey) {
          return <TopicSelector onSelectTopic={handleTopicSelect} onReturnToMenu={resetToMenu} />;
        }
        return (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <button 
                  onClick={() => setCurrentTopicKey(null)}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                >
                  {t('selectAnotherTopic')}
                </button>
                <Scoreboard score={score} />
            </div>

            <ProblemCard 
              topicKey={currentTopicKey}
              problem={problem}
              isLoading={isLoading}
              userAnswer={userAnswer}
              onAnswerChange={(e) => setUserAnswer(e.target.value)}
              onSubmit={checkAnswer}
              feedback={feedback}
              onNextProblem={handleNextProblem}
              incorrectAttempts={incorrectAttempts}
              onGetHint={handleGetHint}
              hint={hint}
              isHintLoading={isHintLoading}
            />

            {error && <p className="text-center text-red-600 bg-red-100 p-3 rounded-lg">{error}</p>}

            <div className="text-center mt-6">
                <button
                    onClick={resetToMenu}
                    className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all shadow-md"
                >
                    {t('finishPracticeButton')}
                </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-4xl mx-auto text-center mb-6">
        <div className="flex justify-center items-center relative">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-800 flex items-center justify-center gap-3 cursor-pointer" onClick={resetToMenu}>
              <BrainIcon className="w-10 h-10 text-yellow-500" />
              <span>{t('appTitle')}</span>
              <SparklesIcon className="w-10 h-10 text-yellow-500" />
            </h1>
            <button
              onClick={() => setMode(user ? 'settings' : 'login')}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-blue-200 transition-colors"
              aria-label={user ? t('settingsAriaLabel') : t('loginAriaLabel')}
            >
              {user ? <UserCircleIcon className="w-8 h-8 text-slate-600" /> : <LoginIcon className="w-8 h-8 text-slate-600"/>}
            </button>
        </div>
        <p className="text-slate-600 mt-2 text-lg">{t('appSubtitle')}</p>
      </header>

      <main className="w-full max-w-4xl mx-auto flex-grow">
        {renderContent()}
      </main>
      <footer className="w-full text-center mt-8 text-slate-500 text-sm">
        <p>{t('footerText')}</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);


export default App;