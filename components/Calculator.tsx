import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { HistoryIcon, BackspaceIcon } from './Icons';

// Hàm tính toán an toàn hơn so với eval()
const safeEvaluate = (expr: string): string => {
  // Thay thế các toán tử hiển thị bằng toán tử tính toán
  const sanitizedExpr = expr.replace(/×/g, '*').replace(/--/g, '+');

  // Kiểm tra cơ bản để ngăn chặn mã độc
  if (/[^0-9+\-*/.() ]/.test(sanitizedExpr)) {
      return "Lỗi";
  }
  
  try {
    const result = new Function('return ' + sanitizedExpr)();
    if (isNaN(result) || !isFinite(result)) {
        return "Lỗi";
    }
    // Trả về kết quả với độ chính xác hợp lý để xử lý các vấn đề về số thực
    return String(Number(result.toPrecision(12)));
  } catch (error) {
    return "Lỗi";
  }
};


const Calculator: React.FC = () => {
    const { t } = useLanguage();
    const [display, setDisplay] = useState('0');
    const [history, setHistory] = useState<string[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    const handleButtonClick = (value: string) => {
        if (display === 'Lỗi' && !['C', 'CE'].includes(value)) {
            return;
        }

        const handleUnaryOperation = (op: (n: number) => number) => {
            const operators = /[+\-×/]/;
            let lastOpIndex = -1;
            // Tìm chỉ số của toán tử cuối cùng để tách số cuối cùng ra
            for (let i = display.length - 1; i >= 0; i--) {
                if (operators.test(display[i])) {
                    if (display[i] === '-' && i > 0 && operators.test(display[i-1])) continue;
                    lastOpIndex = i;
                    break;
                }
            }
            const prefix = lastOpIndex > -1 ? display.substring(0, lastOpIndex + 1) : '';
            const numberStr = lastOpIndex > -1 ? display.substring(lastOpIndex + 1) : display;
    
            if (numberStr) {
                const num = parseFloat(numberStr);
                if (!isNaN(num)) {
                    const result = op(num);
                    if (!isFinite(result)){
                        setDisplay("Lỗi");
                    } else {
                        setDisplay(prefix + String(Number(result.toPrecision(12))));
                    }
                }
            }
        };

        switch (value) {
            case 'C':
                setDisplay('0');
                break;
            case 'CE':
                 const operators = /[+\-×/]/;
                 let lastOpIndex = -1;
                 for (let i = display.length - 1; i >= 0; i--) {
                     if (operators.test(display[i])) {
                         if (display[i] === '-' && i > 0 && operators.test(display[i-1])) continue;
                         lastOpIndex = i;
                         break;
                     }
                 }
                 if (lastOpIndex > -1 && display.substring(lastOpIndex + 1) !== '') {
                     setDisplay(display.substring(0, lastOpIndex + 1));
                 } else {
                     setDisplay('0');
                 }
                break;
            case 'DEL':
                if (display.length > 1) {
                    setDisplay(display.slice(0, -1));
                } else {
                    setDisplay('0');
                }
                break;
            case '=':
                if (display) {
                    const expression = display;
                    const resultStr = safeEvaluate(expression);
                    setDisplay(resultStr);
                    if (resultStr !== 'Lỗi') {
                        setHistory(prev => [`${expression} = ${resultStr}`, ...prev].slice(0, 20));
                    }
                }
                break;
            // Phép toán một ngôi
            case '±': handleUnaryOperation(n => -n); break;
            case '√': handleUnaryOperation(n => Math.sqrt(n)); break;
            case '1/x': handleUnaryOperation(n => 1 / n); break;
            case '%': handleUnaryOperation(n => n / 100); break;
            // Toán tử
            case '.':
                const parts = display.split(/[-+×/]/);
                if (parts.length > 0 && !parts[parts.length - 1].includes('.')) {
                    setDisplay(display + '.');
                }
                break;
            case '+':
            case '-':
            case '×':
            case '/':
                const lastChar = display.slice(-1);
                if (['+', '×', '/'].includes(lastChar)) {
                    setDisplay(display.slice(0, -1) + value);
                } else if (lastChar === '-') {
                    const beforeLast = display.slice(-2, -1);
                     if(['+', '-', '×', '/'].includes(beforeLast)){
                         setDisplay(display.slice(0, -2) + value);
                     } else {
                         setDisplay(display + value);
                     }
                } else {
                    setDisplay(display + value);
                }
                break;
            default: // Số
                if (display === '0') {
                    setDisplay(value);
                } else {
                    setDisplay(display + value);
                }
                break;
        }
    };
    
    const getButtonClass = (btn: string) => {
        if (['/', '×', '-', '+', '='].includes(btn)) {
            return 'bg-amber-500 hover:bg-amber-600 text-white';
        }
        if (['C', 'CE', 'DEL', '%', '1/x', '√', '±'].includes(btn)) {
            return 'bg-slate-400 hover:bg-slate-500 text-white';
        }
        return 'bg-slate-200 hover:bg-slate-300 text-slate-800';
    };

    const handleHistoryClick = (entry: string) => {
        const result = entry.split(' = ')[1] ?? '0';
        setDisplay(result);
        setShowHistory(false);
    };

    const clearHistory = () => {
        setHistory([]);
    };

    const Button = ({ value, className = '', children = value }: { value: string, className?: string, children?: React.ReactNode }) => (
        <button onClick={() => handleButtonClick(value)} className={`text-xl sm:text-2xl font-bold p-3 sm:p-4 rounded-lg transition-colors shadow-sm active:shadow-inner flex items-center justify-center ${getButtonClass(value)} ${className}`}>
            {children}
        </button>
    );


    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg w-full animate-fade-in-up">
            <div className="flex justify-between items-center mb-1">
                <h2 className="text-2xl font-bold text-slate-800">{t('calculatorTitle')}</h2>
                <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label={t('toggleHistoryButtonAriaLabel')}
                >
                    <HistoryIcon className="w-6 h-6 text-slate-500" />
                </button>
            </div>
            <p className="text-slate-500 mb-4">{t('calculatorSubtitle')}</p>
            
            {showHistory && (
                <div className="relative bg-slate-50 p-3 rounded-lg mb-4 animate-fade-in-up max-h-40 overflow-y-auto">
                    <h3 className="text-sm font-bold text-slate-600 mb-2">{t('calculatorHistoryTitle')}</h3>
                    {history.length > 0 ? (
                        <div className="space-y-1 text-right">
                            {history.map((entry, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleHistoryClick(entry)}
                                    className="w-full text-left p-1 rounded hover:bg-slate-200 transition-all text-sm"
                                >
                                    <p className="text-slate-500 truncate">{entry.split(' = ')[0]} =</p>
                                    <p className="font-semibold text-slate-700">{entry.split(' = ')[1]}</p>
                                </button>
                            ))}
                            <button
                                onClick={clearHistory}
                                className="sticky bottom-0 left-0 w-full mt-2 text-xs text-center text-red-500 hover:text-red-700 font-semibold bg-slate-50 py-1"
                            >
                                {t('clearHistoryButton')}
                            </button>
                        </div>
                    ) : (
                        <p className="text-center text-sm text-slate-500 py-4">{t('noHistoryMessage')}</p>
                    )}
                </div>
            )}
                       
            <div className="bg-slate-800 text-white text-4xl font-mono text-right rounded-lg p-4 mb-4 overflow-x-auto break-all min-h-[68px] flex items-center justify-end">
                {display}
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3">
                <Button value="%">%</Button>
                <Button value="CE">CE</Button>
                <Button value="C">C</Button>
                <Button value="DEL"><BackspaceIcon className="w-7 h-7 sm:w-8 sm:h-8" /></Button>

                <Button value="1/x">1/x</Button>
                <Button value="√">√</Button>
                <Button value="±">±</Button>
                <Button value="/">/</Button>

                <Button value="7">7</Button>
                <Button value="8">8</Button>
                <Button value="9">9</Button>
                <Button value="×">×</Button>

                <Button value="4">4</Button>
                <Button value="5">5</Button>
                <Button value="6">6</Button>
                <Button value="-">-</Button>

                <Button value="1">1</Button>
                <Button value="2">2</Button>
                <Button value="3">3</Button>
                <Button value="+">+</Button>

                <Button value="0" className="col-span-2">0</Button>
                <Button value=".">.</Button>
                <Button value="=">=</Button>
            </div>
        </div>
    );
};

export default Calculator;