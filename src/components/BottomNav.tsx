import React from 'react';
import { ActiveTab } from '../types';
import {
  CuteClosetCloudIcon,
  CuteHangerIcon,
  CuteMapPinIcon,
  CuteStarSeaIcon,
} from './CuteIcons';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  savedCount: number;
}

const TABS: {
  id: ActiveTab;
  label: string;
  renderIcon: (active: boolean) => React.ReactNode;
}[] = [
  {
    id: 'tryon',
    label: '星光試衣',
    renderIcon: (active) => (
      <CuteHangerIcon className={`w-5 h-5 transition-transform duration-150 ${active ? 'scale-110' : ''}`} />
    ),
  },
  {
    id: 'closet',
    label: '雲朵衣櫃',
    renderIcon: (active) => (
      <CuteClosetCloudIcon className={`w-5 h-5 transition-transform duration-150 ${active ? 'scale-110' : ''}`} />
    ),
  },
  {
    id: 'spots',
    label: '夢境踩點',
    renderIcon: (active) => (
      <CuteMapPinIcon className={`w-5 h-5 transition-transform duration-150 ${active ? 'scale-110' : ''}`} />
    ),
  },
  {
    id: 'community',
    label: '靈感星海',
    renderIcon: (active) => (
      <CuteStarSeaIcon className={`w-5 h-5 transition-transform duration-150 ${active ? 'scale-110' : ''}`} />
    ),
  },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  savedCount,
}) => {
  return (
    <nav
      aria-label="主要導覽"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/90 backdrop-blur-md border-t border-light-outline-variant px-3 py-1.5 shadow-[0_-6px_24px_-12px_rgba(194,56,120,0.22)]"
    >
      <ul className="max-w-xl mx-auto grid grid-cols-4 gap-1 items-center">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex flex-col items-center gap-0.5 py-1.5 px-2 rounded-full transition-all duration-150 cursor-pointer relative ${
                  isActive
                    ? 'bg-gradient-to-b from-light-primary-container/90 to-light-surface-container text-light-on-primary-container shadow-xs border border-light-primary/20'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.renderIcon(isActive)}
                <span className="font-label text-[11px] font-semibold leading-tight whitespace-nowrap">
                  {tab.label}
                </span>
                {tab.id === 'spots' && savedCount > 0 && (
                  <span className="absolute top-1 right-3 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[10px] leading-4 text-center tabular-nums shadow-xs">
                    {savedCount}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
