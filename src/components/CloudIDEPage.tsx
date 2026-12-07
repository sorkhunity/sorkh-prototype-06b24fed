import React, { useState } from 'react';
import { Persona } from '../types';
import { Terminal, Play, Sparkles, Send, RefreshCw, Copy, Check, CheckCircle, HelpCircle } from 'lucide-react';
import { AI_SUGGESTED_PROMPTS } from '../data/mockData';

interface CloudIDEPageProps {
  activePersona: Persona;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export const CloudIDEPage: React.FC<CloudIDEPageProps> = ({ activePersona = {}, showToast }) => {
  const [code, setCode] = useState<string>(`# خوش آمدید به محیط ابری DaniX IDE ⚡
# وایب شما: ${activePersona.name} (${activePersona.roleTitle})

def greet_user(name):
    print(f"سلام {name}! به دنیای پایتون و هوش مصنوعی خوش آمدی.")
    print("پایتون قراره ابزار جادویی تو باشه برای ساخت بازی و ربات.")

greet_user("${activePersona.name}")
`);
  const [output, setOutput] = useState<string>('>>> محیط ابری آماده اجراست. دکمه «اجرای کد» را بزنید.\n');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'ai'; text: string }>>([
    { role: 'ai', text: `سلام! من DaniX AI دستیار هوش مصنوعی تو هستم. درباره این کد یا هر سوالی در پایتون داری از من بپرس.` }
  ]);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('در حال کامپایل و اجرای کد پایتون در فضای ابری DaniX...\n');
    setTimeout(() => {
      setIsRunning(false);
      setOutput(prev => prev + `\n>>> [خروجی موفق]\nسلام ${activePersona.name}! به دنیای پایتون و هوش مصنوعی خوش آمدی.\nپایتون قراره ابزار جادویی تو باشه برای ساخت بازی و ربات.\n\n[کد بدون خطا اجرا شد 🎉]\n`);
      showToast?.('کد پایتون با موفقیت اجرا شد!', 'success');
    }, 800);
  };

  const handleSendAi = (textToSend?: string) => {
    const promptText = textToSend || aiPrompt;
    if (!promptText.trim()) return;

    const newHistory = [...chatHistory, { role: 'user' as const, text: promptText }];
    setChatHistory(newHistory);
    if (!textToSend) setAiPrompt('');
    setIsAiThinking(true);

    setTimeout(() => {
      setIsAiThinking(false);
      let reply = `درباره سوالت در پایتون: "${promptText}" باید بگم که خیلی عالی پیش میری! استفاده از متدها و توابع در این بخش کاملاً درسته.`;
      if (promptText.includes('بازی') || promptText.includes('game')) {
        reply = `برای ساخت بازی با پایتون، بهترین کتابخانه پایتون Pygame است. می‌تونی یک پنجره بسازی، حلقه بازی (Game Loop) را بنویسی و کاراکتر را حرکت بدهی!`;
      } else if (promptText.includes('ربات') || promptText.includes('telegram')) {
        reply = `برای ساخت ربات تلگرام با پایتون، کتابخانه python-telegram-bot فوق‌العاده‌ست. کافی است توکن ربات را از BotFather بگیری و هندلر پیام‌ها را بنویسی.`;
      }
      setChatHistory([...newHistory, { role: 'ai', text: reply }]);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#113300] text-white p-6 rounded-3xl shadow-xl border border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#113300] text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5" />
              ابری و آنلاین بدون نیاز به نصب
            </span>
            <span className="text-slate-400 text-xs">حساب فعال: {activePersona.name}</span>
          </div>
          <h1 className="text-2xl font-black">محیط کدنویسی و دستیار هوش مصنوعی DaniX AI</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center gap-2 bg-[#113300] hover:bg-sky-500 text-white font-bold px-5 py-3 rounded-2xl shadow-lg transition-all disabled:opacity-50"
          >
            <Play className={`w-5 h-5 fill-white ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'در حال اجرا...' : 'اجرای کد (Run)'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Code Editor Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#113300] rounded-3xl overflow-hidden shadow-xl border border-white/10 flex flex-col h-[520px]">
            <div className="bg-slate-900 px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="ms-2 font-mono text-sky-400">main.py</span>
              </div>
              <span className="text-slate-400 font-medium">Python 3.11 · DaniX Cloud</span>
            </div>
            
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 w-full bg-[#113300] text-emerald-400 p-4 font-mono text-sm focus:outline-none resize-none leading-relaxed"
              spellCheck={false}
            />

            <div className="bg-slate-900 px-4 py-2 border-t border-white/10 flex justify-between items-center text-xs text-slate-400">
              <span>خط ۱، ستون ۱</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(code);
                  showToast?.('کد با موفقیت کپی شد!', 'success');
                }}
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>کپی کد</span>
              </button>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="bg-[#113300] rounded-3xl overflow-hidden shadow-xl border border-white/10 p-4 font-mono text-xs">
            <div className="text-slate-400 mb-2 font-bold flex items-center gap-2 border-b border-white/10 pb-2">
              <Terminal className="w-4 h-4 text-[#113300]" />
              <span>خروجی ترمینال (Terminal Output)</span>
            </div>
            <pre className="text-slate-200 whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
              {output}
            </pre>
          </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="bg-white rounded-3xl shadow-xl border border-sky-100 flex flex-col h-[650px] overflow-hidden">
          <div className="bg-[#113300] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-bold text-sm">دستیار هوش مصنوعی DaniX</h3>
                <span className="text-[11px] text-sky-100">پاسخ‌گوی سوالات پایتون و منطق کد</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  msg.role === 'user' ? 'bg-[#113300] text-white' : 'bg-[#113300] text-white'
                }`}>
                  {msg.role === 'user' ? activePersona.name[0] : 'AI'}
                </div>
                <div className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[80%] ${
                  msg.role === 'user' 
                    ? 'bg-[#113300] text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 shadow-sm border border-sky-100 rounded-tl-none font-medium'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiThinking && (
              <div className="flex gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#113300] text-white flex items-center justify-center text-xs font-bold">AI</div>
                <div className="bg-white p-3 rounded-2xl text-xs text-slate-500 shadow-sm border border-sky-100 flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#113300]" />
                  <span>دستیار در حال تفکر...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t border-sky-100 space-y-2">
            <div className="flex flex-wrap gap-1">
              {AI_SUGGESTED_PROMPTS.slice(0, 3).map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendAi(prompt)}
                  className="text-[10px] bg-sky-50 hover:bg-sky-100 text-sky-800 px-2.5 py-1 rounded-lg font-bold transition-colors text-right"
                >
                  {prompt}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendAi()}
                placeholder="سوال خود را بپرسید..."
                className="flex-1 bg-slate-100 border border-sky-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#113300]"
              />
              <button
                onClick={() => handleSendAi()}
                className="bg-[#113300] hover:bg-sky-700 text-white p-2.5 rounded-xl shadow transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
