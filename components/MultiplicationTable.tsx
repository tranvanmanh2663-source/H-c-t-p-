import React, { useState } from 'react';
import { DuckIcon, MonkeyIcon, PandaIcon, FrogIcon, HippoIcon, FoxIcon, CowIcon, GiraffeIcon, BearIcon, ElephantIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface MultiplicationTableProps {
  onReturnToMenu: () => void;
}

type TableMode = 'multiplication' | 'division';

const tableData = [
  { number: 1, color: 'bg-yellow-200', icon: <DuckIcon className="w-12 h-12" /> },
  { number: 2, color: 'bg-orange-300', icon: <MonkeyIcon className="w-12 h-12" /> },
  { number: 3, color: 'bg-red-300', icon: <PandaIcon className="w-12 h-12" /> },
  { number: 4, color: 'bg-lime-300', icon: <FrogIcon className="w-12 h-12" /> },
  { number: 5, color: 'bg-sky-300', icon: <HippoIcon className="w-12 h-12" /> },
  { number: 6, color: 'bg-orange-400', icon: <FoxIcon className="w-12 h-12" /> },
  { number: 7, color: 'bg-green-300', icon: <CowIcon className="w-12 h-12" /> },
  { number: 8, color: 'bg-amber-300', icon: <GiraffeIcon className="w-12 h-12" /> },
  { number: 9, color: 'bg-yellow-600', icon: <BearIcon className="w-12 h-12" /> },
  { number: 10, color: 'bg-cyan-300', icon: <ElephantIcon className="w-12 h-12" /> },
];

const MultiplicationTable: React.FC<MultiplicationTableProps> = ({ onReturnToMenu }) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<TableMode>('multiplication');

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg w-full animate-fade-in-up">
      <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">{t('multiplicationTables')}</h2>
      
      <div className="flex justify-center border-b border-slate-200 mb-6">
        <button
            onClick={() => setMode('multiplication')}
            className={`px-6 py-2 font-semibold text-lg transition-colors ${mode === 'multiplication' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
        >
            {t('multiplicationMode')}
        </button>
        <button
            onClick={() => setMode('division')}
            className={`px-6 py-2 font-semibold text-lg transition-colors ${mode === 'division' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
        >
            {t('divisionMode')}
        </button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4">
        {tableData.map(table => (
          <div key={table.number} className={`${table.color} rounded-2xl p-2.5 shadow-md flex-shrink-0 w-36`}>
            <div className="flex flex-col items-center gap-2">
              {table.icon}
              <div className="bg-white rounded-lg w-full py-1 text-center">
                <span className="text-2xl font-bold text-slate-700">
                    {mode === 'multiplication' ? `${table.number}x` : `÷${table.number}`}
                </span>
              </div>
              <div className="w-full space-y-1.5 text-center">
                {Array.from({ length: 10 }, (_, i) => i + 1).map(multiplier => {
                    const isMultiplication = mode === 'multiplication';
                    const dividend = table.number * multiplier;
                    const divisor = table.number;
                    const result = multiplier;

                    return (
                        <div key={multiplier} className="bg-white rounded-lg py-1.5">
                            <p className="text-slate-600 font-semibold text-sm sm:text-base">
                            {isMultiplication ? (
                                <>
                                    {divisor} x {result} = <span className="font-bold text-slate-800">{dividend}</span>
                                </>
                            ) : (
                                <>
                                    {dividend} ÷ {divisor} = <span className="font-bold text-slate-800">{result}</span>
                                </>
                            )}
                            </p>
                        </div>
                    );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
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

export default MultiplicationTable;