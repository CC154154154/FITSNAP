import React from 'react';
import { ActiveTab, BodyProfile, FaceConfig } from '../types';
import {
  CuteBrandCloud,
  CuteClosetCloudIcon,
  CuteHangerIcon,
  CuteMapPinIcon,
  CuteSparkleStarIcon,
  CuteStarSeaIcon,
} from './CuteIcons';

interface HeaderProps {
  profile: BodyProfile;
  faceConfig: FaceConfig | null;
  onCycleProfile: () => void;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  savedCount: number;
}

const NAV_ITEMS: { id: ActiveTab; label: string; renderIcon: () => React.ReactNode }[] = [
  { id: 'tryon', label: '星光試衣間', renderIcon: () => <CuteHangerIcon className="w-4 h-4 shrink-0" /> },
  { id: 'closet', label: '雲朵衣帽間', renderIcon: () => <CuteClosetCloudIcon className="w-4 h-4 shrink-0" /> },
  { id: 'spots', label: '夢境約會圖', renderIcon: () => <CuteMapPinIcon className="w-4 h-4 shrink-0" /> },
  { id: 'community', label: '靈感星海', renderIcon: () => <CuteStarSeaIcon className="w-4 h-4 shrink-0" /> },
];

export const Header: React.FC<HeaderProps> = ({
  profile,
  faceConfig,
  onCycleProfile,
  activeTab,
  onTabChange,
  savedCount,
}) => {
  const hasFaceAvatar = Boolean(faceConfig?.enabled && faceConfig.photoDataUrl);

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-light-outline-variant/90 shadow-[0_6px_20px_-14px_rgba(194,56,120,0.22)]">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <CuteBrandCloud className="w-8 h-8 shrink-0" />
          <span className="font-display text-[18px] font-bold leading-6 tracking-tight text-light-on-surface whitespace-nowrap">
            FITSNAP
          </span>
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-medium -rotate-3 pop-btn-yellow">
            DREAM
          </span>
        </div>

        {/* Desktop Inline Navigation */}
        <nav aria-label="桌面版主導覽" className="hidden lg:flex items-center gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-sm whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-light-primary-container/90 text-light-on-primary-container font-semibold shadow-xs border border-light-primary/20'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low/80'
                }`}
              >
                {item.renderIcon()}
                <span>{item.label}</span>
                {item.id === 'spots' && savedCount > 0 && (
                  <span className="ml-0.5 font-mono text-[11px] tabular-nums opacity-80">
                    ({savedCount})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile Switcher Pill */}
        <button
          id="profile-switch-btn"
          type="button"
          onClick={onCycleProfile}
          title="點擊快速切換預設身形"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-full bg-white/95 text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low dreamy-pill-glow transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {hasFaceAvatar && faceConfig ? (
            <img
              src={faceConfig.photoDataUrl}
              alt="我的頭像"
              className="w-5 h-5 rounded-full object-cover border border-light-primary/50 shrink-0"
            />
          ) : (
            <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
          )}
          <span className="font-body text-[12px] text-light-on-surface tabular-nums">
            {profile.gender}・{profile.shape}・{profile.height}cm
          </span>
          <span className="material-symbols-outlined text-[15px] text-light-on-surface-variant" aria-hidden="true">
            expand_more
          </span>
        </button>
      </div>
    </header>
  );
};
