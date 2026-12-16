import React from 'react';
import { PetCompanionConfig, PetPresetId } from '../types';

export const CutePawIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <ellipse cx="8" cy="11.5" rx="2.3" ry="3" fill="#FFD6EA" stroke="#C23878" strokeWidth="1.5" />
    <ellipse cx="14" cy="8.5" rx="2.3" ry="3.1" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="1.5" />
    <ellipse cx="20" cy="11.5" rx="2.3" ry="3" fill="#D8ECFF" stroke="#2B5D9E" strokeWidth="1.5" />
    <path
      d="M8.5 18.8C8.5 15.6 11 13.8 14 13.8C17 13.8 19.5 15.6 19.5 18.8C19.5 21 17.7 22.3 15.6 22C14.6 21.8 13.4 21.8 12.4 22C10.3 22.3 8.5 21 8.5 18.8Z"
      fill="#FFD6EA"
      stroke="#C23878"
      strokeWidth="1.6"
    />
  </svg>
);

export const CutePetArtwork: React.FC<{
  preset: Exclude<PetPresetId, 'none' | 'custom'>;
  className?: string;
}> = ({ preset, className = 'w-20 h-20' }) => {
  if (preset === 'shiba') {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <ellipse cx="48" cy="86" rx="26" ry="5" fill="#C23878" opacity="0.16" />
        {/* Tail */}
        <path d="M68 68C79 64 82 52 74 47C69 44 65 49 68 54" stroke="#E5A25D" strokeWidth="7" strokeLinecap="round" />
        {/* Body */}
        <path d="M30 56C28 70 31 82 48 82C65 82 68 70 66 56H30Z" fill="#F4C185" stroke="#8C5327" strokeWidth="2.4" />
        <ellipse cx="48" cy="70" rx="11" ry="10" fill="#FFF9F0" />
        {/* Ears */}
        <path d="M27 33L22 14L40 24Z" fill="#F4C185" stroke="#8C5327" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M28 28L25.5 19L35 24.5Z" fill="#FFD6EA" />
        <path d="M69 33L74 14L56 24Z" fill="#F4C185" stroke="#8C5327" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M68 28L70.5 19L61 24.5Z" fill="#FFD6EA" />
        {/* Head */}
        <ellipse cx="48" cy="40" rx="23" ry="20" fill="#F4C185" stroke="#8C5327" strokeWidth="2.4" />
        <path d="M30 43C30 35 37 32 48 36C59 32 66 35 66 43C66 54 58 59 48 59C38 59 30 54 30 43Z" fill="#FFF9F0" />
        {/* Brows & eyes */}
        <circle cx="40" cy="34" r="2.2" fill="#FFF9F0" />
        <circle cx="56" cy="34" r="2.2" fill="#FFF9F0" />
        <circle cx="39" cy="41" r="2.6" fill="#3A2B45" />
        <circle cx="57" cy="41" r="2.6" fill="#3A2B45" />
        <circle cx="38.2" cy="40" r="0.9" fill="#FFFFFF" />
        <circle cx="56.2" cy="40" r="0.9" fill="#FFFFFF" />
        <ellipse cx="33" cy="45.5" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.7" />
        <ellipse cx="63" cy="45.5" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.7" />
        <ellipse cx="48" cy="44.5" rx="2.8" ry="2" fill="#3A2B45" />
        <path d="M44 48.2C45.5 50 47.2 49.8 48 48.2C48.8 49.8 50.5 50 52 48.2" stroke="#3A2B45" strokeWidth="2" strokeLinecap="round" />
        {/* Pastel Ribbon Collar */}
        <path d="M34 59C40 62 56 62 62 59" stroke="#C23878" strokeWidth="4" strokeLinecap="round" />
        <circle cx="48" cy="63" r="3.5" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="1.5" />
        {/* Paws */}
        <ellipse cx="38" cy="81" rx="5.5" ry="3.8" fill="#FFF9F0" stroke="#8C5327" strokeWidth="2" />
        <ellipse cx="58" cy="81" rx="5.5" ry="3.8" fill="#FFF9F0" stroke="#8C5327" strokeWidth="2" />
      </svg>
    );
  }

  if (preset === 'cat') {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <ellipse cx="48" cy="86" rx="24" ry="5" fill="#C23878" opacity="0.16" />
        {/* Tail */}
        <path d="M64 73C77 73 82 61 76 52" stroke="#F8BA7E" strokeWidth="6.5" strokeLinecap="round" />
        {/* Body */}
        <path d="M32 57C30 71 34 82 48 82C62 82 66 71 64 57H32Z" fill="#FFD19B" stroke="#9A5C2B" strokeWidth="2.4" />
        <ellipse cx="48" cy="70" rx="9.5" ry="9" fill="#FFFDF8" />
        {/* Ears */}
        <path d="M28 36L25 14L42 25Z" fill="#FFD19B" stroke="#9A5C2B" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M29.5 31L28 19.5L38 26Z" fill="#FFD6EA" />
        <path d="M68 36L71 14L54 25Z" fill="#FFD19B" stroke="#9A5C2B" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M66.5 31L68 19.5L58 26Z" fill="#FFD6EA" />
        {/* Head */}
        <ellipse cx="48" cy="41" rx="22" ry="19" fill="#FFD19B" stroke="#9A5C2B" strokeWidth="2.4" />
        {/* Forehead stripes */}
        <path d="M44 23V28M48 22V29M52 23V28" stroke="#D9833D" strokeWidth="2.2" strokeLinecap="round" />
        {/* Whiskers */}
        <path d="M22 42L29 43M22 47L29 46M74 42L67 43M74 47L67 46" stroke="#9A5C2B" strokeWidth="1.6" strokeLinecap="round" />
        {/* Eyes & face */}
        <circle cx="39" cy="41" r="2.7" fill="#3A2B45" />
        <circle cx="57" cy="41" r="2.7" fill="#3A2B45" />
        <circle cx="38.2" cy="40" r="1" fill="#FFFFFF" />
        <circle cx="56.2" cy="40" r="1" fill="#FFFFFF" />
        <ellipse cx="33.5" cy="46" rx="3.2" ry="1.9" fill="#FF9AC7" opacity="0.75" />
        <ellipse cx="62.5" cy="46" rx="3.2" ry="1.9" fill="#FF9AC7" opacity="0.75" />
        <path d="M46.5 44.5L48 46.2L49.5 44.5Z" fill="#E36D9E" />
        <path d="M44 48.2C45.5 50 47.2 49.6 48 48C48.8 49.6 50.5 50 52 48.2" stroke="#3A2B45" strokeWidth="1.9" strokeLinecap="round" />
        {/* Sky-blue bow collar */}
        <path d="M35 59C41 62 55 62 61 59" stroke="#2B5D9E" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M48 61L42 57.5V64.5L48 61ZM48 61L54 57.5V64.5L48 61Z" fill="#D8ECFF" stroke="#2B5D9E" strokeWidth="1.4" />
        <ellipse cx="39" cy="81" rx="5" ry="3.5" fill="#FFFDF8" stroke="#9A5C2B" strokeWidth="2" />
        <ellipse cx="57" cy="81" rx="5" ry="3.5" fill="#FFFDF8" stroke="#9A5C2B" strokeWidth="2" />
      </svg>
    );
  }

  if (preset === 'bunny') {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <ellipse cx="48" cy="86" rx="23" ry="5" fill="#C23878" opacity="0.16" />
        {/* Long bunny ears */}
        <ellipse cx="38" cy="21" rx="6.5" ry="16" transform="rotate(-10 38 21)" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2.4" />
        <ellipse cx="38.5" cy="22" rx="3.2" ry="10.5" transform="rotate(-10 38.5 22)" fill="#FFD6EA" />
        <ellipse cx="58" cy="21" rx="6.5" ry="16" transform="rotate(10 58 21)" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2.4" />
        <ellipse cx="57.5" cy="22" rx="3.2" ry="10.5" transform="rotate(10 57.5 22)" fill="#FFD6EA" />
        {/* Fluffy tail */}
        <circle cx="66" cy="72" r="6" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2.2" />
        {/* Body */}
        <path d="M33 58C31 72 35 82 48 82C61 82 65 72 63 58H33Z" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2.4" />
        {/* Head */}
        <ellipse cx="48" cy="44" rx="21" ry="17.5" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2.4" />
        <circle cx="40" cy="44" r="2.6" fill="#3A2B45" />
        <circle cx="56" cy="44" r="2.6" fill="#3A2B45" />
        <circle cx="39.2" cy="43" r="0.9" fill="#FFFFFF" />
        <circle cx="55.2" cy="43" r="0.9" fill="#FFFFFF" />
        <ellipse cx="34" cy="48.5" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.75" />
        <ellipse cx="62" cy="48.5" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.75" />
        <path d="M46.5 47.5L48 49L49.5 47.5Z" fill="#FF8EC7" />
        <path d="M45 51C46.2 52.3 47.5 52 48 50.8C48.5 52 49.8 52.3 51 51" stroke="#3A2B45" strokeWidth="1.8" strokeLinecap="round" />
        {/* Star Ribbon */}
        <path d="M36 61C42 64 54 64 60 61" stroke="#FF99CC" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 59L49.2 62.2L52.4 63.4L49.2 64.6L48 67.8L46.8 64.6L43.6 63.4L46.8 62.2L48 59Z" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="1.2" />
        <ellipse cx="40" cy="81" rx="5" ry="3.5" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2" />
        <ellipse cx="56" cy="81" rx="5" ry="3.5" fill="#FFFFFF" stroke="#B68CB2" strokeWidth="2" />
      </svg>
    );
  }

  if (preset === 'poodle') {
    return (
      <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
        <ellipse cx="48" cy="86" rx="24" ry="5" fill="#C23878" opacity="0.16" />
        {/* Fluffy Cloud Ears */}
        <circle cx="25" cy="43" r="9.5" fill="#FBE9D7" stroke="#A67653" strokeWidth="2.2" />
        <circle cx="71" cy="43" r="9.5" fill="#FBE9D7" stroke="#A67653" strokeWidth="2.2" />
        {/* Body */}
        <path d="M33 57C31 71 35 82 48 82C61 82 65 71 63 57H33Z" fill="#FFF5EB" stroke="#A67653" strokeWidth="2.4" />
        {/* Fluffy Head Puff */}
        <circle cx="40" cy="28" r="9" fill="#FFF5EB" stroke="#A67653" strokeWidth="2.2" />
        <circle cx="56" cy="28" r="9" fill="#FFF5EB" stroke="#A67653" strokeWidth="2.2" />
        <circle cx="48" cy="24" r="10" fill="#FFF5EB" stroke="#A67653" strokeWidth="2.2" />
        <ellipse cx="48" cy="42" rx="20" ry="17" fill="#FFF5EB" stroke="#A67653" strokeWidth="2.4" />
        {/* Eyes & Nose */}
        <circle cx="40" cy="41" r="2.6" fill="#3A2B45" />
        <circle cx="56" cy="41" r="2.6" fill="#3A2B45" />
        <circle cx="39.2" cy="40" r="0.9" fill="#FFFFFF" />
        <circle cx="55.2" cy="40" r="0.9" fill="#FFFFFF" />
        <ellipse cx="34.5" cy="46" rx="3.2" ry="1.9" fill="#FF9AC7" opacity="0.7" />
        <ellipse cx="61.5" cy="46" rx="3.2" ry="1.9" fill="#FF9AC7" opacity="0.7" />
        <ellipse cx="48" cy="45" rx="3" ry="2.2" fill="#3A2B45" />
        <path d="M44.5 49C46 50.5 47.4 50.2 48 48.8C48.6 50.2 50 50.5 51.5 49" stroke="#3A2B45" strokeWidth="1.9" strokeLinecap="round" />
        {/* Lavender ribbon */}
        <path d="M36 59C42 62 54 62 60 59" stroke="#7E64C4" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="48" cy="62.5" r="3.4" fill="#FFD6EA" stroke="#C23878" strokeWidth="1.3" />
        <ellipse cx="39" cy="81" rx="5" ry="3.6" fill="#FFF5EB" stroke="#A67653" strokeWidth="2" />
        <ellipse cx="57" cy="81" rx="5" ry="3.6" fill="#FFF5EB" stroke="#A67653" strokeWidth="2" />
      </svg>
    );
  }

  // corgi
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <ellipse cx="48" cy="86" rx="27" ry="5" fill="#C23878" opacity="0.16" />
      {/* Body */}
      <rect x="28" y="56" width="40" height="26" rx="13" fill="#F5B26B" stroke="#8C5327" strokeWidth="2.4" />
      <ellipse cx="48" cy="70" rx="12" ry="10" fill="#FFFFFF" />
      {/* Big Corgi Ears */}
      <path d="M29 34L17 12L42 23Z" fill="#F5B26B" stroke="#8C5327" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M28.5 28.5L22 17.5L36.5 23.5Z" fill="#FFD6EA" />
      <path d="M67 34L79 12L54 23Z" fill="#F5B26B" stroke="#8C5327" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M67.5 28.5L74 17.5L59.5 23.5Z" fill="#FFD6EA" />
      {/* Head */}
      <ellipse cx="48" cy="40" rx="22" ry="19" fill="#F5B26B" stroke="#8C5327" strokeWidth="2.4" />
      <path d="M44 22H52L55 41C62 43 65 48 64 53C61 57 55 59 48 59C41 59 35 57 32 53C31 48 34 43 41 41L44 22Z" fill="#FFFFFF" />
      <circle cx="38.5" cy="40.5" r="2.6" fill="#3A2B45" />
      <circle cx="57.5" cy="40.5" r="2.6" fill="#3A2B45" />
      <circle cx="37.7" cy="39.5" r="0.9" fill="#FFFFFF" />
      <circle cx="56.7" cy="39.5" r="0.9" fill="#FFFFFF" />
      <ellipse cx="33" cy="46" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.7" />
      <ellipse cx="63" cy="46" rx="3.4" ry="2" fill="#FF9AC7" opacity="0.7" />
      <ellipse cx="48" cy="45" rx="2.9" ry="2.1" fill="#3A2B45" />
      <path d="M44 49C45.8 51.2 50.2 51.2 52 49" stroke="#3A2B45" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="48" cy="52" rx="2.5" ry="2" fill="#FF8EC7" />
      {/* Yellow scarf */}
      <path d="M33 59C41 63 55 63 63 59" stroke="#FFF0B3" strokeWidth="5" strokeLinecap="round" />
      <path d="M33 59C41 63 55 63 63 59" stroke="#9C7A00" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="37" cy="82" rx="5.5" ry="3.6" fill="#FFFFFF" stroke="#8C5327" strokeWidth="2" />
      <ellipse cx="59" cy="82" rx="5.5" ry="3.6" fill="#FFFFFF" stroke="#8C5327" strokeWidth="2" />
    </svg>
  );
};

export const PetAccessoryLayer: React.FC<{
  accessory: PetCompanionConfig['accessory'];
}> = ({ accessory }) => {
  if (!accessory || accessory === 'none') return null;

  if (accessory === 'bow') {
    return (
      <svg
        viewBox="0 0 64 34"
        fill="none"
        aria-hidden="true"
        className="absolute -top-[8%] left-1/2 -translate-x-1/2 w-[54%] drop-shadow-xs pointer-events-none"
      >
        <path
          d="M32 17L12 6C8 4 5 8 7 14L10 22C12 26 17 27 22 24L32 17Z"
          fill="#FF99CC"
          stroke="#C23878"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M32 17L52 6C56 4 59 8 57 14L54 22C52 26 47 27 42 24L32 17Z"
          fill="#FF99CC"
          stroke="#C23878"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="17" r="6" fill="#FFF0B3" stroke="#9C7A00" strokeWidth="2.2" />
      </svg>
    );
  }

  if (accessory === 'beret') {
    return (
      <svg
        viewBox="0 0 68 38"
        fill="none"
        aria-hidden="true"
        className="absolute -top-[14%] left-1/2 -translate-x-1/2 w-[62%] drop-shadow-xs pointer-events-none"
      >
        <path d="M35 8L38 2" stroke="#6B54B8" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M10 27C10 14 23 7 37 8C51 9 60 16 58 26C56 32 45 33 34 32C22 31 10 32 10 27Z"
          fill="#EAE8FF"
          stroke="#6B54B8"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M16 28C26 25 43 25 53 28" stroke="#C23878" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (accessory === 'glasses') {
    return (
      <svg
        viewBox="0 0 80 34"
        fill="none"
        aria-hidden="true"
        className="absolute top-[33%] left-1/2 -translate-x-1/2 w-[66%] drop-shadow-xs pointer-events-none"
      >
        <path
          d="M22 27C22 27 8 19 8 12C8 8 11 5 15 5C18 5 20.5 6.8 22 9.2C23.5 6.8 26 5 29 5C33 5 36 8 36 12C36 19 22 27 22 27Z"
          fill="#FF8EC7"
          fillOpacity="0.82"
          stroke="#C23878"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M58 27C58 27 44 19 44 12C44 8 47 5 51 5C54 5 56.5 6.8 58 9.2C59.5 6.8 62 5 65 5C69 5 72 8 72 12C72 19 58 27 58 27Z"
          fill="#FF8EC7"
          fillOpacity="0.82"
          stroke="#C23878"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M36 12H44" stroke="#C23878" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="15" cy="11" r="2" fill="#FFFFFF" opacity="0.85" />
        <circle cx="51" cy="11" r="2" fill="#FFFFFF" opacity="0.85" />
      </svg>
    );
  }

  // cape
  return (
    <svg
      viewBox="0 0 80 42"
      fill="none"
      aria-hidden="true"
      className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[82%] drop-shadow-xs pointer-events-none"
    >
      <path
        d="M22 8C32 14 48 14 58 8L72 34C56 40 24 40 8 34L22 8Z"
        fill="#D8ECFF"
        fillOpacity="0.92"
        stroke="#2B5D9E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M40 16L42 22L48 24L42 26L40 32L38 26L32 24L38 22L40 16Z"
        fill="#FFF0B3"
        stroke="#9C7A00"
        strokeWidth="1.2"
      />
      <circle cx="40" cy="11" r="3.6" fill="#FF99CC" stroke="#C23878" strokeWidth="1.6" />
    </svg>
  );
};

export const PetStageOverlay: React.FC<{
  pet: PetCompanionConfig;
  compact?: boolean;
}> = ({ pet, compact = false }) => {
  if (pet.preset === 'none') return null;

  const sideClass = pet.side === 'left' ? 'left-2.5' : 'right-2.5';
  const basePx = compact ? 58 : 88;
  const px = Math.round((basePx * pet.scale) / 100);

  return (
    <div
      className={`absolute bottom-10 ${sideClass} z-10 pointer-events-none flex flex-col items-center`}
    >
      <div
        style={{ width: `${px}px`, height: `${px}px` }}
        className="relative drop-shadow-[0_6px_12px_rgba(58,43,69,0.2)]"
      >
        {pet.preset === 'custom' && pet.customPhotoDataUrl ? (
          <img
            src={pet.customPhotoDataUrl}
            alt={pet.name || '我的毛孩'}
            className="w-full h-full object-contain rounded-[18px]"
          />
        ) : (
          pet.preset !== 'custom' && (
            <CutePetArtwork preset={pet.preset} className="w-full h-full" />
          )
        )}
        <PetAccessoryLayer accessory={pet.accessory} />
      </div>
      {pet.name.trim() && !compact && (
        <span className="-mt-1 px-2 py-0.5 rounded-full bg-white/92 border border-light-outline-variant font-label text-[10px] font-semibold text-light-primary shadow-xs whitespace-nowrap">
          {pet.name.trim()}
        </span>
      )}
    </div>
  );
};

