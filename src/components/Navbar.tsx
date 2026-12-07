import React from 'react';
import { Persona } from '../types';
import { Sparkles, Code2, BookOpen, Terminal, Crown, ShieldAlert, Flame, Zap } from 'lucide-react';
import OrganizationServices from './OrganizationServices';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  personas: Record<'danial' | 'sara', Persona>;
  activePersona: Persona;
  onSwitchPersona: (p: Persona) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, personas, activePersona = { streak: 12, name: 'کاربر' }, onSwitchPersona }) => {
  const navItems = [
    { id: 'dashboard', label: 'داشبورد من', icon: Sparkles },
    { id: 'catalog', label: 'کورس‌ها و وایب‌ها', icon: BookOpen },
    { id: 'ide', label: 'کدنویس ابری DaniX', icon: Terminal },
    { id: 'pricing', label: 'خرید اشتراک', icon: Crown },
    { id: 'admin', label: 'پنل مدیریت', icon: ShieldAlert },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0EA5E9] text-white shadow-md border-b border-sky-400/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCurrentTab?.('dashboard')}
            className="flex items-center gap-2.5 group focus:outline-none text-right"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/35 group-hover:scale-105 transition-transform shadow-inner shrink-0">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-black text-base sm:text-lg tracking-tight block leading-tight text-white">DaniX Code</span>
              <span className="text-[10px] text-sky-100 font-medium tracking-wide block">پایتون و هوش مصنوعی</span>
            </div>
          </button>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1.5 bg-sky-950/25 p-1.5 rounded-2xl border border-white/15 shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#0EA5E9] shadow-md'
                    : 'text-white/90 hover:bg-white/15'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right side active profile icon badge */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 bg-sky-950/30 px-3 py-1.5 rounded-xl border border-white/15 text-xs font-bold shrink-0 text-white shadow-inner">
            <Flame className="w-4 h-4 text-amber-300 fill-amber-300 animate-bounce" />
            <span>{activePersona?.streak || 12} روز</span>
          </div>
          <div className="flex items-center gap-2 bg-sky-950/30 px-3 py-1.5 rounded-xl border border-white/15 text-xs font-bold text-white shadow-inner" title={activePersona?.name}>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center border border-white/40">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <span className="hidden sm:inline">{activePersona?.name || 'دانش‌آموز'}</span>
          </div>
        </div>
      </div>

      {/* Mobile bottom / secondary nav */}
      <div className="lg:hidden flex items-center justify-around bg-sky-950/90 border-t border-sky-400/20 px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab?.(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                isActive ? 'text-white bg-sky-600 shadow' : 'text-sky-200 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      <OrganizationServices business="آموزش هوش مصنوعی ساخت سیستم های هوشمند و" />
    </header>
  );
};
