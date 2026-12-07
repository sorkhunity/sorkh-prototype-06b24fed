import React from 'react';
import { Sparkles, Code2, ShieldCheck, CheckCircle, AlertCircle } from 'lucide-react';
import { Persona, PricingPlan, Transaction } from './types';
import { MOCK_COURSES, MOCK_LESSONS, MOCK_PERSONAS, MOCK_PRICING_PLANS, FAQ_ITEMS } from './data/mockData';

import { PersonaSwitcher } from './components/PersonaSwitcher';
import { Navbar } from './components/Navbar';
import { CatalogPage } from './components/CatalogPage';
import { DashboardPage } from './components/DashboardPage';
import { LessonPage } from './components/LessonPage';
import { CloudIDEPage } from './components/CloudIDEPage';
import { AdminPanelPage } from './components/AdminPanelPage';
import { useAppState } from './hooks/useAppState';

export default function App() {
  const {
    currentPersona,
    currentRoute,
    selectedCourseId,
    selectedLessonId,
    toastMessage,
    userXp,
    userStreak,
    enrolledCourses,
    completedLessons,
    transactions,
    setSelectedCourseId,
    setSelectedLessonId,
    navigateTo,
    showToast,
    handleSwitchPersona,
    handleEnrollCourse,
    handleCompleteLesson,
    handleSubscribePlan,
  } = useAppState();

  const renderCurrentView = () => {
    switch (currentRoute) {
      case 'catalog':
        return (
          <CatalogPage 
            courses={MOCK_COURSES} 
            onSelectCourse={(course) => {
              setSelectedCourseId(course.id);
              navigateTo('lesson');
            }}
            activePersona={currentPersona}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage 
            persona={currentPersona}
            userXp={userXp}
            userStreak={userStreak}
            enrolledCourses={enrolledCourses}
            completedLessons={completedLessons}
            courses={MOCK_COURSES}
            lessons={MOCK_LESSONS}
            transactions={transactions}
            onNavigate={navigateTo}
            onSelectCourse={(id) => {
              setSelectedCourseId(id);
              navigateTo('lesson');
            }}
            onOpenIDE={() => navigateTo('ide')}
          />
        );
      case 'lesson':
        return (
          <LessonPage 
            lessons={MOCK_LESSONS}
            selectedLessonId={selectedLessonId}
            onSelectLesson={(id) => setSelectedLessonId(id)}
            onCompleteLesson={handleCompleteLesson}
            completedLessons={completedLessons}
            onOpenIDE={() => navigateTo('ide')}
            onBack={() => navigateTo('catalog')}
          />
        );
      case 'ide':
        return (
          <CloudIDEPage 
            persona={currentPersona}
            showToast={showToast}
          />
        );
      case 'pricing':
        return (
          <PricingPage 
            plans={MOCK_PRICING_PLANS}
            faqs={FAQ_ITEMS}
            onSubscribe={handleSubscribePlan}
            showToast={showToast}
          />
        );
      case 'admin':
        return (
          <AdminPanelPage 
            transactions={transactions}
            enrolledCourses={enrolledCourses}
            courses={MOCK_COURSES}
            showToast={showToast}
          />
        );
      default:
        return (
          <CatalogPage 
            courses={MOCK_COURSES} 
            onSelectCourse={(course) => {
              setSelectedCourseId(course.id);
              navigateTo('lesson');
            }}
            activePersona={currentPersona}
          />
        );
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-[#090D16] font-sans rtl selection:bg-[#0EA5E9] selection:text-white" dir="rtl">
      {/* Top Brand Notification Bar / Persona Switcher */}
      <div className="bg-[#090D16] text-white px-4 py-2 text-xs flex flex-wrap justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-[#0284C7] px-2.5 py-0.5 rounded-full text-white font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            وایب کدینگ DaniX
          </span>
          <span className="text-slate-300 hidden sm:inline">پایتون، هوش مصنوعی و ساخت اپ ویژه نوجوانان با هوش مصنوعی</span>
        </div>
        <div className="flex items-center gap-3">
          <PersonaSwitcher 
            currentPersona={currentPersona} 
            onSwitch={handleSwitchPersona} 
          />
        </div>
      </div>

      {/* Main Navigation Bar */}
      <Navbar 
        currentTab={currentRoute} 
        setCurrentTab={(tab) => navigateTo(tab)} 
        personas={{ danial: MOCK_PERSONAS[0], sara: MOCK_PERSONAS[1] }}
        activePersona={currentPersona}
        onSwitchPersona={handleSwitchPersona}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {renderCurrentView()}
      </main>

      {/* Footer */}
      <footer className="bg-[#090D16] text-white border-t border-white/10 pt-12 pb-8 px-4 sm:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0284C7] to-[#0EA5E9] flex items-center justify-center shadow-md">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">DaniX<span className="text-[#0EA5E9]">.ir</span></span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              پلتفرم آموزش برنامه‌نویسی پایتون و هوش مصنوعی مخصوص نوجوانان (۱۴ تا ۱۸ سال). یادگیری بدون گرامر خسته‌کننده با دستیار هوش مصنوعی DaniX AI.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><button onClick={() => navigateTo('catalog')} className="hover:text-[#0EA5E9] transition-colors">کاتالوگ دوره‌ها</button></li>
              <li><button onClick={() => navigateTo('dashboard')} className="hover:text-[#0EA5E9] transition-colors">داشبورد یادگیرنده</button></li>
              <li><button onClick={() => navigateTo('ide')} className="hover:text-[#0EA5E9] transition-colors">محیط کدنویسی ابری و DaniX AI</button></li>
              <li><button onClick={() => navigateTo('pricing')} className="hover:text-[#0EA5E9] transition-colors">تعرفه اشتراک‌ها</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">پرسونا‌های فعال</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0EA5E9]"></span>
                دانیال پرورش (۱۴ ساله - عاشق گیم و پایتون)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
                سارا مهدوی (۱۶ ساله - هوش مصنوعی و تلگرام)
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">نماد اعتماد و گارانتی</h4>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              تمام دوره‌ها دارای ضمانت یادگیری و پشتیبانی آنلاین از طریق دستیار هوش مصنوعی DaniX AI هستند.
            </p>
            <div className="flex items-center gap-3">
              <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-200">
                <ShieldCheck className="w-5 h-5 text-[#0EA5E9]" />
                <span>گواهینامه رسمی پایان دوره پایتون و هوش مصنوعی</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400">
          <p>© ۱۴۰۳ پلتفرم آموزشی DaniX. تمامی حقوق محفوظ است.</p>
          <p className="mt-2 sm:mt-0">توسعه یافته با استانداردهای مدرن آموزشی و هوش مصنوعی ⚡</p>
        </div>
      </footer>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 animate-bounce duration-300">
          <div className={`px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium border ${
            toastMessage.type === 'success' 
              ? 'bg-[#0284C7] text-white border-[#0EA5E9]' 
              : toastMessage.type === 'error'
              ? 'bg-rose-600 text-white border-rose-500'
              : 'bg-[#090D16] text-white border-[#0284C7]'
          }`}>
            {toastMessage.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}
    </div>
  );
}
