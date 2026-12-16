import React from 'react';

interface IconProps {
  className?: string;
}

/** Smiling pastel star-cloud brand mascot */
export const CuteBrandCloud: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 27.5H25.5C29.1 27.5 32 24.7 32 21.3C32 18.2 29.7 15.6 26.7 15.2C25.8 11.4 22.4 8.5 18.2 8.5C13.8 8.5 10.2 11.7 9.6 15.9C6.4 16.5 4 19.2 4 22.4C4 25.2 6.8 27.5 11 27.5Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Cute eyes & smile */}
    <circle cx="14.5" cy="20" r="1.3" fill="#591336" />
    <circle cx="21.5" cy="20" r="1.3" fill="#591336" />
    <circle cx="12.2" cy="21.8" r="1.4" fill="#FF9BC8" opacity="0.85" />
    <circle cx="23.8" cy="21.8" r="1.4" fill="#FF9BC8" opacity="0.85" />
    <path
      d="M16.5 22.2C17.2 23.2 18.8 23.2 19.5 22.2"
      stroke="#591336"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Floating star accent */}
    <path
      d="M28.5 4L29.6 6.9L32.5 8L29.6 9.1L28.5 12L27.4 9.1L24.5 8L27.4 6.9L28.5 4Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

/** Cute pastel hanger with sparkle (Try-On / 本命衣櫃) */
export const CuteHangerIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 9.5C14 8 15.8 7.6 15.8 6.1C15.8 5 14.9 4.2 13.8 4.2C12.7 4.2 12 4.9 12 5.8"
      stroke="#C23878"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M14 10L4.8 16.5C3.5 17.4 4.1 19.5 5.8 19.5H22.2C23.9 19.5 24.5 17.4 23.2 16.5L14 10Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M14 13.3L14.7 15L16.4 15.7L14.7 16.4L14 18.1L13.3 16.4L11.6 15.7L13.3 15L14 13.3Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="0.9"
    />
  </svg>
);

/** Cute cloud wardrobe icon */
export const CuteClosetCloudIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect
      x="5"
      y="5"
      width="18"
      height="18"
      rx="6"
      fill="#EAF4FF"
      stroke="#2B5D9E"
      strokeWidth="1.8"
    />
    <path d="M14 5V23" stroke="#2B5D9E" strokeWidth="1.5" />
    <circle cx="11.2" cy="14" r="1.4" fill="#FF99CC" stroke="#C23878" strokeWidth="1" />
    <circle cx="16.8" cy="14" r="1.4" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="1" />
    <path
      d="M22.5 3.5L23.2 5.3L25 6L23.2 6.7L22.5 8.5L21.8 6.7L20 6L21.8 5.3L22.5 3.5Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="0.9"
    />
  </svg>
);

/** Cute pastel map pin with heart/star center */
export const CuteMapPinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 24.2C14 24.2 21.5 17.6 21.5 11.7C21.5 7.5 18.1 4.2 14 4.2C9.9 4.2 6.5 7.5 6.5 11.7C6.5 17.6 14 24.2 14 24.2Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M14 8.4L15 10.7L17.4 11.5L15 12.4L14 14.7L13 12.4L10.6 11.5L13 10.7L14 8.4Z"
      fill="#FF99CC"
      stroke="#C23878"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

/** Cute dreamy star sea / community icon */
export const CuteStarSeaIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 4.2L16.4 10.4L22.8 11.6L17.6 15.8L18.8 22.2L14 19L9.2 22.2L10.4 15.8L5.2 11.6L11.6 10.4L14 4.2Z"
      fill="#EAE8FF"
      stroke="#6B54B8"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="12.2" cy="13.2" r="1" fill="#3A2B45" />
    <circle cx="15.8" cy="13.2" r="1" fill="#3A2B45" />
    <path d="M13 15.1C13.5 15.7 14.5 15.7 15 15.1" stroke="#C23878" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** Cute smiling face camera / put-my-face-on-model icon */
export const CuteFaceStickerIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14.5" r="9.2" fill="#FFEBF5" stroke="#C23878" strokeWidth="1.8" />
    <circle cx="10.8" cy="13.5" r="1.25" fill="#591336" />
    <circle cx="17.2" cy="13.5" r="1.25" fill="#591336" />
    <circle cx="9.1" cy="15.8" r="1.5" fill="#FFA6D2" opacity="0.8" />
    <circle cx="18.9" cy="15.8" r="1.5" fill="#FFA6D2" opacity="0.8" />
    <path
      d="M12.2 16.4C13 17.5 15 17.5 15.8 16.4"
      stroke="#591336"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M21.8 4L22.6 6.2L24.8 7L22.6 7.8L21.8 10L21 7.8L18.8 7L21 6.2L21.8 4Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1"
    />
  </svg>
);

/** Cute magic wand icon for AI Stylist */
export const CuteMagicWandIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M6.5 21.5L15.5 12.5" stroke="#C23878" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M18 4.8L19.4 8.6L23.2 10L19.4 11.4L18 15.2L16.6 11.4L12.8 10L16.6 8.6L18 4.8Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="9.2" cy="8.5" r="1.3" fill="#9BC8FF" />
    <circle cx="21.8" cy="18.5" r="1.4" fill="#FFB2D8" />
  </svg>
);

/** Cute pastel four-point sparkle star */
export const CuteSparkleStarIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 3.8L16.5 11.5L24.2 14L16.5 16.5L14 24.2L11.5 16.5L3.8 14L11.5 11.5L14 3.8Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="21.5" cy="6.8" r="1.6" fill="#FFB2D8" />
  </svg>
);

/** Cute pastel crystal gem for accessories */
export const CuteGemIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M8.5 6.5H19.5L23.5 12L14 22.8L4.5 12L8.5 6.5Z"
      fill="#D8ECFF"
      stroke="#2B5D9E"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M4.5 12H23.5" stroke="#2B5D9E" strokeWidth="1.4" />
    <path d="M14 22.8L10.5 12L14 6.5L17.5 12L14 22.8Z" fill="#FFFFFF" opacity="0.55" />
  </svg>
);

/** Cute pastel shoe/bag charm */
export const CuteShoeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M7.5 10.5H20.5L22 21.5C22 22.6 21.1 23.5 20 23.5H8C6.9 23.5 6 22.6 6 21.5L7.5 10.5Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M10.5 10.5V8.5C10.5 6.6 12.1 5 14 5C15.9 5 17.5 6.6 17.5 8.5V10.5"
      stroke="#C23878"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M14 14.3L14.7 16L16.4 16.7L14.7 17.4L14 19.1L13.3 17.4L11.6 16.7L13.3 16L14 14.3Z"
      fill="#FFF0B3"
    />
  </svg>
);

/** Cute pastel gacha capsule for random blind-box look */
export const CuteGachaIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="9.5" fill="#EAF4FF" stroke="#C23878" strokeWidth="1.8" />
    <path d="M4.6 14H23.4" stroke="#C23878" strokeWidth="1.8" />
    <path
      d="M4.6 14C4.6 8.8 8.8 4.5 14 4.5C19.2 4.5 23.4 8.8 23.4 14H4.6Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="1.8"
    />
    <circle cx="14" cy="14" r="2.8" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="1.5" />
  </svg>
);

/** Cute sparkling bookmark star */
export const CuteBookmarkStarIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M7.5 5.5C7.5 4.4 8.4 3.5 9.5 3.5H18.5C19.6 3.5 20.5 4.4 20.5 5.5V23.5L14 19.2L7.5 23.5V5.5Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M14 8L14.9 10.3L17.2 11.2L14.9 12.1L14 14.4L13.1 12.1L10.8 11.2L13.1 10.3L14 8Z"
      fill="#FF99CC"
      stroke="#C23878"
      strokeWidth="0.9"
    />
  </svg>
);

/** Cute dreamy moon & cloud for weather/alert strips */
export const CuteMoonCloudIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M18.5 5.2C16.2 5.4 14.4 7.3 14.4 9.7C14.4 12.2 16.4 14.2 18.9 14.2C20.6 14.2 22.1 13.3 22.9 11.9C21.1 12.1 19.3 10.9 18.8 9.1C18.3 7.7 18.6 6.2 18.5 5.2Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M8.8 22H18.4C20.7 22 22.5 20.2 22.5 18.1C22.5 16.1 21 14.5 19.1 14.3C18.5 11.9 16.3 10.1 13.7 10.1C10.9 10.1 8.6 12.1 8.2 14.8C6.2 15.2 4.7 16.9 4.7 18.9C4.7 20.6 6.5 22 8.8 22Z"
      fill="#FFFFFF"
      stroke="#C23878"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

/** Cute pastel ruler & star for Body Tune */
export const CuteRulerStarIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect
      x="5"
      y="9.5"
      width="18"
      height="9"
      rx="4"
      transform="rotate(-14 14 14)"
      fill="#D8ECFF"
      stroke="#2B5D9E"
      strokeWidth="1.7"
    />
    <path d="M9.5 12L10.2 14.6M13.5 11L14.2 13.6M17.5 10L18.2 12.6" stroke="#2B5D9E" strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M22.5 17.5L23.2 19.3L25 20L23.2 20.7L22.5 22.5L21.8 20.7L20 20L21.8 19.3L22.5 17.5Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="0.9"
    />
  </svg>
);

/** Cute pastel calendar with star */
export const CuteCalendarStarIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="4.5" y="6.5" width="19" height="17" rx="5" fill="#FFFFFF" stroke="#C23878" strokeWidth="1.7" />
    <path d="M4.5 11.5H23.5" stroke="#C23878" strokeWidth="1.6" />
    <path d="M9.5 4.5V8M18.5 4.5V8" stroke="#C23878" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M14 13.8L14.8 16L17 16.8L14.8 17.6L14 19.8L13.2 17.6L11 16.8L13.2 16L14 13.8Z"
      fill="#FFF0B3"
      stroke="#9C7A00"
      strokeWidth="0.9"
    />
  </svg>
);

/** Cute pastel heart sparkle */
export const CuteHeartIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className = 'w-4 h-4',
  filled = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5C12 20.5 4 15.2 4 9.5C4 6.7 6.2 4.5 8.8 4.5C10.4 4.5 11.5 5.3 12 6.3C12.5 5.3 13.6 4.5 15.2 4.5C17.8 4.5 20 6.7 20 9.5C20 15.2 12 20.5 12 20.5Z"
      fill={filled ? '#FF7EB6' : '#FFF5FA'}
      stroke="#C23878"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {filled && <circle cx="8.5" cy="8.2" r="1.1" fill="#FFFFFF" opacity="0.85" />}
  </svg>
);
