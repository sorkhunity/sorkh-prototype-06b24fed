import React, { useState } from 'react';
import { Course, Lesson, Persona } from '../types';
import { PlayCircle, Code, CheckCircle2, ArrowRight, MessageSquare, Send, Sparkles, Terminal } from 'lucide-react';

interface LessonPageProps {
  course: Course;
  lessons: Lesson[];
  activePersona: Persona;
  onBack: () => void;
  onOpenIDE: () => void;
}

export const LessonPage: React.FC<LessonPageProps> = ({ course = {}, lessons = [], activePersona = {}, onBack, onOpenIDE }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(lessons[0] || {
    id: 'l-1',
    courseId: course.id,
    title: 'مقدمه دوره',
    duration: '۱۰ دقیقه',
    completed: false,
    type: 'video',
  });

  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    {
      sender: 'bot',
      text: `سلام ${activePersona.name}! من دستیار هوشمند DaniX هستم. درباره این درس سوالی داری؟ بپرس تا با هم حلش کنیم!`,
    },
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = () => {
    if (!inputVal.trim()) return;
    const userMsg = inputVal;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputVal('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `سوال عالی‌ای بود! برای حل این بخش در پایتون، کافیه از یک حلقه ساده یا تابع استفاده کنی. بیا توی محیط کدنویسی تِستش کنیم!`,
        },
      ]);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl border border-sky-100 shadow-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-sky-700 hover:text-[#0284C7] transition-all"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به داشبورد</span>
        </button>
        <h1 className="text-sm md:text-base font-black text-sky-950 line-clamp-1">{course.title}</h1>
        <button
          onClick={onOpenIDE}
          className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-sky-950 font-black rounded-xl text-xs flex items-center gap-2 shadow"
        >
          <Terminal className="w-4 h-4" />
          <span>محیط کد ابری</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Lesson View */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-sky-950 rounded-3xl overflow-hidden aspect-video relative shadow-xl flex flex-col items-center justify-center text-white p-6">
            <img src={course.image} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-25" />
            <div className="relative z-10 text-center space-y-4">
              <div className="w-20 h-20 bg-amber-400 text-sky-950 rounded-full flex items-center justify-center mx-auto shadow-lg cursor-pointer hover:scale-105 transition-all">
                <PlayCircle className="w-10 h-10 fill-sky-950 text-amber-400" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-black">{selectedLesson.title}</h2>
                <p className="text-xs text-sky-200">مدت زمان: {selectedLesson.duration}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 border border-sky-100 shadow-sm space-y-4">
            <h3 className="text-base font-black text-sky-950">توضیحات و نکات درس</h3>
            <p className="text-xs text-sky-800 leading-relaxed">
              {selectedLesson.contentSnippet || course.longDescription}
            </p>
            <div className="pt-4 border-t border-sky-100 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>درس تکمیل شده</span>
              </span>
              <button
                onClick={onOpenIDE}
                className="px-5 py-2.5 bg-[#0284C7] text-white rounded-xl font-bold text-xs shadow hover:bg-sky-700 transition-all flex items-center gap-2"
              >
                <Code className="w-4 h-4" />
                <span>تمرین در محیط کدنویسی</span>
              </button>
            </div>
          </div>
        </div>

        {/* Lessons Playlist & DaniX AI Sidebar */}
        <div className="space-y-6">
          {/* Lessons List */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
            <h3 className="text-base font-black text-sky-950">سرفصل‌های دوره</h3>
            <div className="space-y-2.5 max-h-80 overflow-y-auto pl-1">
              {lessons.map((lesson, idx) => {
                const isSelected = lesson.id === selectedLesson.id;
                return (
                  <div
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-sky-50 border-[#0284C7] shadow-sm'
                        : 'bg-white border-sky-100 hover:bg-sky-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                        lesson.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-100 text-sky-700'
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-black text-sky-950 line-clamp-1">{lesson.title}</h4>
                        <span className="text-[11px] text-sky-500 font-medium">{lesson.duration}</span>
                      </div>
                    </div>
                    {lesson.completed && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* DaniX AI Companion Widget */}
          <div className="bg-gradient-to-br from-sky-900 to-sky-950 text-white rounded-3xl p-6 shadow-md border border-sky-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-sky-950 flex items-center justify-center font-black">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black">دستیار هوشمند DaniX AI</h4>
                <p className="text-[11px] text-sky-200">همراه آموزشی شما در این درس</p>
              </div>
            </div>

            <div className="bg-sky-950/60 rounded-2xl p-4 h-48 overflow-y-auto space-y-3 border border-sky-800/80">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#0284C7] text-white rounded-tr-none'
                        : 'bg-sky-900 text-sky-100 rounded-tl-none border border-sky-700'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="سوالت رو از هوش مصنوعی بپرس..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 bg-sky-900/80 border border-sky-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-sky-300 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={handleSend}
                className="p-2.5 bg-amber-400 hover:bg-amber-300 text-sky-950 rounded-xl font-bold shadow transition-all"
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
