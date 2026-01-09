
import React from 'react';
import { LayoutDashboard, Flame, ListChecks, ScrollText, Crosshair } from 'lucide-react';

export const CATEGORIES = {
  foco: { color: 'bg-indigo-500', label: 'Deep Work' },
  saude: { color: 'bg-emerald-500', label: 'Saúde' },
  descanso: { color: 'bg-amber-500', label: 'Recuperação' },
};

export const NAVIGATION_ITEMS = [
  { id: 'overview', label: 'Visão Geral', icon: <LayoutDashboard size={20} /> },
  { id: 'daily-focus', label: 'Foco de Hoje', icon: <Crosshair size={20} /> },
  { id: 'manifesto', label: 'O Manifesto', icon: <ScrollText size={20} /> },
  { id: 'cave-mode', label: 'Modo Caverna', icon: <Flame size={20} /> },
  { id: 'routine', label: 'Rotina Diária', icon: <ListChecks size={20} /> },
] as const;

export const INITIAL_ROUTINE = [
  { id: '1', time: '05:00', activity: 'Despertar e Hidratação', completed: false, category: 'saude' },
  { id: '2', time: '06:00', activity: 'Sessão Deep Work #1', completed: false, category: 'foco' },
  { id: '3', time: '09:00', activity: 'Treino de Alta Intensidade', completed: false, category: 'saude' },
  { id: '4', time: '14:00', activity: 'Sessão Deep Work #2', completed: false, category: 'foco' },
  { id: '5', time: '21:00', activity: 'Desconexão Total', completed: false, category: 'descanso' },
];
