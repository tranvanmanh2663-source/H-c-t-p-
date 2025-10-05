import React from 'react';
import type { User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { LANGUAGES } from '../lib/translations';
import { GearIcon, HistoryIcon } from './Icons';

interface SettingsProps {
    user: User | null;
    onLogout: () => void;
    onNavigate: (mode: 'history' | 'login') => void;
    onReturnToMenu: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onLogout, onNavigate, onReturnToMenu }) => {
    const { t, language, setLanguage } = useLanguage();

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value);
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in-up">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">{t('settingsTitle')}</h2>
            
            {user && (
                <div className="text-center mb-6 bg-slate-100 p-4 rounded-lg">
                    <p className="text-slate-600">{t('loggedInAs')}</p>
                    <p className="font-bold text-slate-800 text-lg">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                </div>
            )}
            
            <div className="space-y-6">
                {/* Language Settings */}
                <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-2 rounded-full">
                        <GearIcon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-slate-700">{t('language')}</h3>
                        <p className="text-slate-500 mb-3">{t('selectLanguage')}</p>
                        <select 
                            value={language} 
                            onChange={handleLanguageChange}
                            className="w-full max-w-xs p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        >
                            {Object.entries(LANGUAGES).map(([code, name]) => (
                                <option key={code} value={code}>{name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* History */}
                <div className="flex items-start gap-4">
                     <div className="bg-green-100 p-2 rounded-full">
                        <HistoryIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-slate-700">{t('historyTitle')}</h3>
                        <p className="text-slate-500 mb-3">{t('viewHistory')}</p>
                        <button 
                            onClick={() => onNavigate('history')}
                            className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                        >
                            {t('viewHistoryButton')}
                        </button>
                    </div>
                </div>

                 {/* Logout Button */}
                 {user && (
                    <div className="border-t pt-6">
                        <button 
                            onClick={onLogout}
                            className="w-full text-lg font-bold bg-red-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-600 transition-all"
                        >
                            {t('logoutButton')}
                        </button>
                    </div>
                 )}
            </div>

            <div className="mt-8 text-center">
                <button onClick={onReturnToMenu} className="text-slate-600 hover:text-blue-600 font-semibold transition-colors">
                    &larr; {t('backToMenu')}
                </button>
            </div>
        </div>
    );
}

export default Settings;
