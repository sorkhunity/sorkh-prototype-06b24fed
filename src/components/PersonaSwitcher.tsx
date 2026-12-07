import React from 'react';
import { Persona } from '../types';

interface PersonaSwitcherProps {
  personas: Record<'danial' | 'sara', Persona>;
  activePersona: Persona;
  onSwitch: (p: Persona) => void;
}

export const PersonaSwitcher: React.FC<PersonaSwitcherProps> = ({ personas = {} as any, activePersona = {} as any, onSwitch }) => {
  const personaList = personas ? Object.values(personas) : [];
  return (
    <div className="flex items-center gap-2 bg-sky-900/40 p-1.5 rounded-2xl border border-sky-400/30">
      <span className="text-xs text-sky-200 hidden md:inline px-2">انتخاب پروفایل:</span>
      {personaList.map((p: any) => {
        if (!p) return null;
        const isActive = activePersona && activePersona.id === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onSwitch?.(p)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              isActive
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30 ring-2 ring-white/50'
                : 'text-sky-100 hover:bg-sky-800/60'
            }`}
          >
            <img src={p.avatar} alt={p.name} className="w-5 h-5 rounded-full object-cover" />
            <span>{p.name.split(' ')[0]}</span>
            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>}
          </button>
        );
      })}
    </div>
  );
};
