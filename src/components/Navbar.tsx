import React, { useState } from 'react';
import { Code2, BookOpen, LayoutDashboard, Terminal, CreditCard, Shield, Sparkles, User, Award, Flame, Calendar, X, CheckCircle2 } from 'lucide-react';
import { Persona } from '../types';
import { OrganizationServices } from './OrganizationServices';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  personas: Record<string, Persona>;
  activePersona: Persona;
  onSwitchPersona: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, personas, activePersona, onSwitchPersona }) => {
  const [showProfileModal, setShowProfileModal] = useState(false);

  const navItems = [
    { id: 'catalog', label: 'کاتالوگ دوره‌ها', icon: BookOpen },
    { id: 'dashboard', label: 'داشبورد من', icon: LayoutDashboard },
    { id: 'lesson', label: 'درس‌نامه', icon: Code2 },
    { id: 'ide', label: 'محیط ابری و DaniX AI', icon: Terminal },
    { id: 'pricing', label: 'تعرفه اشتراک', icon: CreditCard },
    { id: 'admin', label: 'مدیریت و ثبت‌نام‌ها', icon: Shield },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0284C7] shadow-lg border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Slogan */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab?.('catalog')}>
          <div className="w-11 h-11 rounded-2xl bg-[#090D16] flex items-center justify-center shadow-md border border-white/20">
            <Code2 className="w-6 h-6 text-[#0EA5E9]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight text-white">DaniX<span className="text-[#090D16] bg-white/20 px-1.5 py-0.5 rounded text-xs ms-1">پایتون نوجوانان</span></span>
            </div>
            <p className="text-xs text-slate-100 hidden sm:block">یادگیری پایتون و هوش مصنوعی بدون گرامر خسته‌کننده</p>
          </div>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#090D16]/30 p-1.5 rounded-2xl border border-white/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#090D16] text-white shadow-md'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#0EA5E9]' : 'text-white/70'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right side: Profile modal trigger & Organization Services */}
        <div className="flex items-center gap-3">
          <OrganizationServices />

          {/* Profile & Subscription Duration Trigger */}
          <button
            onClick={() => setShowProfileModal(true)}
            className="flex items-center gap-2.5 bg-[#090D16] px-3.5 py-2 rounded-2xl border border-white/20 hover:border-white/40 transition-all shadow-md group"
            title="مشاهده مشخصات و مدت زمان اشتراک"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0EA5E9] flex items-center justify-center text-white font-bold overflow-hidden border border-white/30">
              <User className="w-4 h-4" />
            </div>
            <div className="text-start hidden sm:block">
              <div className="text-xs font-bold text-white group-hover:text-[#0EA5E9] transition-colors">{activePersona?.name || 'دانیال پرورش'}</div>
              <div className="text-[10px] text-sky-200">اشتراک پرو • ۲۲ روز باقیمانده</div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar Below Header */}
      <div className="flex lg:hidden overflow-x-auto px-4 py-2 bg-[#0284C7] border-t border-white/10 gap-2 no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab?.(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#090D16] text-white shadow'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Profile & Subscription Duration Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#090D16] text-white border border-white/20 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200" dir="rtl">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-white bg-white/5 p-2 rounded-xl transition-colors"
              aria-label="بستن"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#0284C7] to-[#0EA5E9] flex items-center justify-center text-white shadow-lg border border-white/20">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">{activePersona?.name || 'دانیال پرورش'}</h3>
                <p className="text-xs text-[#0EA5E9] font-medium mt-0.5">{activePersona?.role || 'بازی‌ساز نوجوان'}</p>
                <div className="inline-flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded-lg text-[11px] text-slate-300 mt-2">
                  <Sparkles className="w-3 h-3 text-[#0EA5E9]" />
                  <span>{activePersona?.level || 'کدباز سطح ۳'}</span>
                </div>
              </div>
            </div>

            {/* Subscription Duration Box */}
            <div className="bg-gradient-to-r from-[#0284C7]/20 to-[#0EA5E9]/20 border border-[#0EA5E9]/30 rounded-2xl p-4 mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-sky-200 font-medium flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#0EA5E9]" />
                  وضعیت اشتراک فعال
                </span>
                <span className="bg-[#0EA5E9] text-[#090D16] px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  پرو کریتور
                </span>
              </div>
              
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-400">تاریخ شروع اشتراک:</span>
                  <span className="font-bold text-white">۱۴۰۳/۱۰/۰۱</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span className="text-slate-400">تاریخ انقضا:</span>
                  <span className="font-bold text-white">۱۴۰۳/۱۱/۰۱</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">مدت باقیمانده:</span>
                  <span className="font-bold text-[#0EA5E9] bg-[#0EA5E9]/10 px-2 py-0.5 rounded">۲۲ روز از ۳۰ روز</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">استریک یادگیری</div>
                  <div className="text-sm font-bold text-white">{activePersona?.streak || 12} روز متوالی</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0284C7]/20 text-[#0EA5E9] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">امتیاز کل (XP)</div>
                  <div className="text-sm font-bold text-white">{activePersona?.xp || 2450} XP</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowProfileModal(false);
                  setCurrentTab?.('pricing');
                }}
                className="flex-1 bg-[#0284C7] hover:bg-[#0284C7]/80 text-white font-bold py-2.5 rounded-xl text-xs transition-colors shadow-lg"
              >
                تمدید یا ارتقای اشتراک
              </button>
              <button
                onClick={() => setShowProfileModal(false)}
                className="px-4 bg-white/10 hover:bg-white/20 text-white font-medium py-2.5 rounded-xl text-xs transition-colors"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
