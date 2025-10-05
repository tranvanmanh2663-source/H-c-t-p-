import React, { useState } from 'react';
import type { User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LoginProps {
    onLoginSuccess: (user: User) => void;
    onReturnToMenu: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onReturnToMenu }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && email.trim()) {
            onLoginSuccess({ name, email });
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg animate-fade-in-up">
            <h2 className="text-3xl font-bold text-slate-800 mb-2 text-center">{t('loginTitle')}</h2>
            <p className="text-slate-500 mb-6 text-center">{t('loginSubtitle')}</p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">{t('nameLabel')}</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder={t('namePlaceholder')}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">{t('emailLabel')}</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder={t('emailPlaceholder')}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    {t('loginButton')}
                </button>
            </form>
            <div className="mt-6 text-center">
                <button onClick={onReturnToMenu} className="text-slate-600 hover:text-blue-600 font-semibold transition-colors">
                    &larr; {t('backToMenu')}
                </button>
            </div>
        </div>
    );
};

export default Login;
