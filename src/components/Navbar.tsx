import OrganizationServices from "./OrganizationServices";
import React from 'react';
import { Persona } from '../types';
import { PersonaSwitcher } from './PersonaSwitcher';
import { Sparkles, Code2, BookOpen, Terminal, Crown, Flame } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  personas: Record<'danial' | 'sara', Persona>;
  activePersona: Persona;
  onSwitchPersona: (p: Persona) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, personas, activePersona = {}, onSwitchPersona }) => {
  const navItems = [
    { id: 'dashboard', label: 'داشبورد من', icon: Sparkles },
    { id: 'catalog', label: 'کورس‌ها و وایب‌ها', icon: BookOpen },
    { id: 'ide', label: 'کدنویس ابری DaniX', icon: Terminal },
    { id: 'pricing', label: 'خرید اشتراک', icon: Crown },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0EA5E9] text-white shadow-md border-b border-sky-400/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setCurrentTab?.('dashboard')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:scale-105 transition-transform shadow-inner">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <span className="font-black text-lg tracking-tight block leading-tight">DaniX Code</span>
              <span className="text-[10px] text-sky-100 font-medium tracking-wide">کدنویسی و هوش مصنوعی نوجوانان</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-sky-900/20 p-1 rounded-xl border border-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab?.(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-white text-[#0EA5E9] shadow-md'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 bg-sky-900/40 px-3 py-1.5 rounded-xl border border-sky-400/30 text-xs font-bold">
            <Flame className="w-4 h-4 text-amber-300 fill-amber-300 animate-bounce" />
            <span>{activePersona.streak} روز استمرار</span>
          </div>
          <PersonaSwitcher
            personas={personas}
            activePersona={activePersona}
            onSwitch={onSwitchPersona}
          />
        </div>
      </div>

      {/* Mobile bottom / secondary nav */}
      <div className="md:hidden flex items-center justify-around bg-sky-950/60 border-t border-sky-500/20 px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab?.(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                isActive ? 'text-white bg-sky-500/65' : 'text-sky-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    <OrganizationServices business={"آموزش هوش مصنوعی ساخت سیستم های هوشمند و"} />
</header>
  );
};
