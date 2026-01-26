
import React from 'react';
import { NAVIGATION_ITEMS } from '../constants';
import { NavigationTab } from '../types';
import { LogOut, CloudCheck, Cloud } from 'lucide-react';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onLogout: () => void;
  isSaving: boolean;
  userName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, isSaving, userName }) => {
  return (
    <aside className="w-20 md:w-64 border-r border-zinc-800 flex flex-col items-center md:items-start p-4 md:p-6 transition-all duration-300 bg-black">
      <div className="mb-12 flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('overview')}>
        <div className="relative w-10 h-10 flex items-center justify-center">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 transition-transform duration-500 group-hover:scale-110">
            <path d="M16 2L4 30H9L16 14L23 30H28L16 2Z" fill="white"/>
            <path d="M12 22H20V24H12V22Z" fill="black"/>
          </svg>
          <div className="absolute inset-0 bg-white/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <h1 className="hidden md:block text-xl font-black tracking-tighter italic">ARBEN</h1>
      </div>
      
      <nav className="flex-1 w-full space-y-2">
        {NAVIGATION_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as NavigationTab)}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-zinc-900 text-white shadow-lg shadow-black' 
                : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
            }`}
          >
            <span className={`${activeTab === item.id ? 'text-white' : 'group-hover:text-white'}`}>
              {item.icon}
            </span>
            <span className="hidden md:block font-medium text-sm">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4 w-full">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 text-[10px] uppercase font-bold text-zinc-600">
          {isSaving ? (
            <span className="flex items-center gap-1.5 animate-pulse">
              <Cloud size={10} /> Sincronizando...
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-600">
              <CloudCheck size={10} /> Cloud Ativa
            </span>
          )}
        </div>

        <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex items-center justify-between gap-3 group">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Logado como</p>
            <p className="text-xs font-bold truncate text-white">{userName}</p>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"
            title="Sair"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};
