import React, { useMemo, useState } from 'react';
import {
  CITY_WEATHER_PRESETS,
  DRESS_CODE_THEMES,
  DUO_PARTNERS,
  GENDER_OPTIONS,
  SEASON_COLOR_PROFILES,
  SLOT_ORDER,
  analyzeOutfitColors,
  computeDuoHarmony,
  computeOutfitMatchScore,
  resolveModelPreviewImage,
} from '../data/fitsnapData';
import {
  BodyProfile,
  DateSpot,
  EquippedLook,
  FaceConfig,
  GarmentOverlayMap,
  GenderIdentity,
  LiveWeatherInfo,
  PetCompanionConfig,
  SeasonColorType,
  WardrobeCategory,
  WardrobeItem,
  WardrobeSlot,
} from '../types';
import {
  CuteBookmarkStarIcon,
  CuteFaceStickerIcon,
  CuteGachaIcon,
  CuteGemIcon,
  CuteHangerIcon,
  CuteMagicWandIcon,
  CuteMapPinIcon,
  CuteMoonCloudIcon,
  CuteRulerStarIcon,
  CuteShoeIcon,
  CuteSparkleStarIcon,
} from './CuteIcons';
import { CutePawIcon, PetStageOverlay } from './CutePets';
import { DuoCardModal } from './DuoCardModal';
import { ModelWithFace } from './ModelWithFace';
import { SafeImage } from './SafeImage';

interface TryOnHomeProps {
  profile: BodyProfile;
  spot: DateSpot;
  equippedLook: EquippedLook;
  wardrobe: WardrobeItem[];
  lookNumber: number;
  isLookSaved: boolean;
  customModelPhoto: string | null;
  faceConfig: FaceConfig | null;
  pet: PetCompanionConfig;
  garmentOverlays: GarmentOverlayMap;
  seasonColor: SeasonColorType | null;
  liveWeather: LiveWeatherInfo | null;
  weatherLoading: boolean;
  selectedWeatherCity: string;
  onSelectGender: (gender: GenderIdentity) => void;
  onCycleSpot: () => void;
  onFetchLiveWeather: (cityName: string) => void;
  onClearLiveWeather: () => void;
  onOpenBodyTune: () => void;
  onOpenFaceStudio: () => void;
  onOpenPetStudio: () => void;
  onOpenOverlayStudio: () => void;
  onOpenSeasonQuiz: () => void;
  onOpenShare: () => void;
  onOpenStylist: () => void;
  onNotify: (msg: string, icon?: string) => void;
  onEquipItem: (item: WardrobeItem) => void;
  onShuffleLook: () => void;
  onToggleSaveLook: () => void;
  onNavigateTab: (tab: 'closet' | 'spots' | 'community') => void;
}

const ANGLE_MODES = [
  { id: 'front', label: '正面實穿', transform: 'scale-100' },
  { id: 'mirror', label: '鏡面微轉', transform: '-scale-x-100' },
  { id: 'detail', label: '比例特寫', transform: 'scale-105' },
];

const CATEGORY_CHIPS: {
  id: WardrobeCategory;
  label: string;
  renderIcon: () => React.ReactNode;
}[] = [
  { id: '全部戰袍', label: '全部星裝', renderIcon: () => <CuteSparkleStarIcon className="w-4 h-4 shrink-0" /> },
  { id: '本命衣櫃', label: '心動本命', renderIcon: () => <CuteHangerIcon className="w-4 h-4 shrink-0" /> },
  { id: '飾品盒', label: '星塵珠寶盒', renderIcon: () => <CuteGemIcon className="w-4 h-4 shrink-0" /> },
  { id: '鞋包配件', label: '漫步鞋履', renderIcon: () => <CuteShoeIcon className="w-4 h-4 shrink-0" /> },
];

export const TryOnHome: React.FC<TryOnHomeProps> = ({
  profile,
  spot,
  equippedLook,
  wardrobe,
  lookNumber,
  isLookSaved,
  customModelPhoto,
  faceConfig,
  pet,
  garmentOverlays,
  seasonColor,
  liveWeather,
  weatherLoading,
  selectedWeatherCity,
  onSelectGender,
  onCycleSpot,
  onFetchLiveWeather,
  onClearLiveWeather,
  onOpenBodyTune,
  onOpenFaceStudio,
  onOpenPetStudio,
  onOpenOverlayStudio,
  onOpenSeasonQuiz,
  onOpenShare,
  onOpenStylist,
  onNotify,
  onEquipItem,
  onShuffleLook,
  onToggleSaveLook,
  onNavigateTab,
}) => {
  const [tryonMode, setTryonMode] = useState<'solo' | 'duo'>('solo');
  const [partnerIdx, setPartnerIdx] = useState(0);
  const [dressCodeId, setDressCodeId] = useState(DRESS_CODE_THEMES[2].id);
  const [isDuoCardOpen, setIsDuoCardOpen] = useState(false);
  const [angleIdx, setAngleIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<WardrobeSlot>('上衣');
  const [activeCategory, setActiveCategory] = useState<WardrobeCategory>('全部戰袍');
  const [swapTrayOpen, setSwapTrayOpen] = useState(false);

  const partner = DUO_PARTNERS[partnerIdx];
  const activeDressCode =
    DRESS_CODE_THEMES.find((t) => t.id === dressCodeId) || DRESS_CODE_THEMES[0];
  const duoHarmony = useMemo(
    () => computeDuoHarmony(equippedLook, activeDressCode.id, partner.role),
    [equippedLook, activeDressCode.id, partner.role]
  );
  const angle = ANGLE_MODES[angleIdx];
  const modelPreviewImg =
    customModelPhoto || resolveModelPreviewImage(equippedLook, profile.gender);
  const hasFullBodyOverride = Boolean(customModelPhoto);
  const hasActiveFace = Boolean(faceConfig?.enabled && faceConfig.photoDataUrl && !hasFullBodyOverride);
  const hasActiveCutoutOverlay = SLOT_ORDER.some(
    (slot) => Boolean(equippedLook[slot]?.cutoutOverlayImg && garmentOverlays[slot]?.enabled)
  );
  const heightDiff = partner.height - profile.height;
  const effectiveSpot = useMemo(
    () => (liveWeather ? { ...spot, temp: liveWeather.temp } : spot),
    [spot, liveWeather]
  );
  const matchScore = useMemo(
    () => computeOutfitMatchScore(equippedLook, effectiveSpot, profile.shape),
    [equippedLook, effectiveSpot, profile.shape]
  );
  const colorAnalysis = useMemo(
    () => analyzeOutfitColors(equippedLook, seasonColor),
    [equippedLook, seasonColor]
  );
  const activeSeasonProfile = seasonColor ? SEASON_COLOR_PROFILES[seasonColor] : null;

  // Subtle height/fit visual scaling for responsive feedback when user tunes body proportions
  const heightRatioScale = 0.96 + ((profile.height - 145) / 45) * 0.08;

  const filteredSwapItems = useMemo(() => {
    if (activeCategory === '全部戰袍') {
      return wardrobe.filter((item) => item.slot === selectedSlot);
    }
    return wardrobe.filter((item) => item.category === activeCategory);
  }, [wardrobe, activeCategory, selectedSlot]);

  const handleSlotClick = (slot: WardrobeSlot) => {
    setSelectedSlot(slot);
    setActiveCategory('全部戰袍');
    setSwapTrayOpen(true);
  };

  const handleCategoryClick = (cat: WardrobeCategory) => {
    setActiveCategory(cat);
    setSwapTrayOpen(true);
  };

  return (
    <div className="flex flex-col gap-3.5 relative">
      {/* Date Spot Context Card */}
      <section
        aria-label="約會景點穿搭情境"
        className="rounded-[26px] dreamy-card border border-light-outline-variant p-3.5 flex flex-col gap-2.5 relative overflow-hidden"
      >
        {/* Subtle cute decorative sparkle in card corner */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -right-1 w-12 h-12 opacity-60"
        >
          <path
            d="M24 4L26.5 12.5L35 15L26.5 17.5L24 26L21.5 17.5L13 15L21.5 12.5L24 4Z"
            fill="#FFF0B3"
          />
          <circle cx="10" cy="28" r="3" fill="#FFD6EA" />
        </svg>

        <div className="flex items-center justify-between gap-2 relative">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => onNavigateTab('spots')}
              title="查看全部約會景點"
              className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0 pop-btn-yellow cursor-pointer"
            >
              <CuteMapPinIcon className="w-6 h-6" />
            </button>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="font-headline text-[16px] font-semibold text-light-on-surface text-balance leading-tight">
                  {spot.name}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-medium tabular-nums shrink-0">
                  {matchScore}% 很可以
                </span>
              </div>
              <p className="font-mono text-[12px] text-light-on-surface-variant tabular-nums truncate">
                {spot.meta}
              </p>
            </div>
          </div>

          <button
            id="spot-switch-btn"
            type="button"
            onClick={onCycleSpot}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low dreamy-pill-glow transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] text-light-tertiary" aria-hidden="true">
              swap_horiz
            </span>
            <span className="font-label text-[12px] font-semibold whitespace-nowrap">漫遊下一站</span>
          </button>
        </div>

        {/* Weather & Outfit Alert Strip */}
        <div className="rounded-[18px] bg-gradient-to-r from-light-surface-container via-light-surface-container-low/80 to-light-surface-container-highest/70 border border-white/80 px-3 py-2 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <CuteMoonCloudIcon className="w-5 h-5 shrink-0 mt-0.5" />
              {liveWeather ? (
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-[11px] font-bold text-light-primary tabular-nums">
                      {liveWeather.city}即時 {liveWeather.temp}°C（體感 {liveWeather.apparentTemp}°C）
                    </span>
                    <span className="font-mono text-[10px] text-light-on-surface-variant tabular-nums">
                      {liveWeather.conditionLabel}・降雨 {liveWeather.rainChance}%
                    </span>
                  </div>
                  <p className="font-body text-[12px] text-light-on-surface leading-snug">
                    {liveWeather.outfitTip}
                  </p>
                </div>
              ) : (
                <p className="font-body text-[12px] text-light-on-surface leading-snug">
                  {spot.alert}
                </p>
              )}
            </div>
            {liveWeather && (
              <button
                type="button"
                onClick={onClearLiveWeather}
                className="shrink-0 px-2 py-0.5 rounded-full bg-white/90 border border-light-outline-variant font-label text-[10px] font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer whitespace-nowrap"
              >
                景點預設
              </button>
            )}
          </div>

          {/* Live Open-Meteo City Quick Switch */}
          <div className="flex items-center justify-between gap-1.5 flex-wrap pt-1 border-t border-white/70">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {CITY_WEATHER_PRESETS.map((city) => {
                const isLiveCity = liveWeather?.city === city.name;
                return (
                  <button
                    key={city.name}
                    type="button"
                    disabled={weatherLoading}
                    onClick={() => onFetchLiveWeather(city.name)}
                    className={`px-2 py-0.5 rounded-full font-label text-[10px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isLiveCity
                        ? 'bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/40'
                        : 'bg-white/85 text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface'
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={weatherLoading}
              onClick={() => onFetchLiveWeather(selectedWeatherCity)}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-light-primary border border-light-primary/35 font-label text-[10px] font-semibold hover:bg-light-primary-container/50 disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                {weatherLoading ? 'sync' : 'partly_cloudy_day'}
              </span>
              <span>{weatherLoading ? '更新氣象中...' : '即時氣象'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Split Studio + Quick Swap Rail */}
      <section aria-label="虛擬模特試穿區" className="grid grid-cols-12 gap-3 items-stretch">
        {/* Left 8 Cols: Virtual Model Stage */}
        <div className="col-span-8 lg:col-span-7 rounded-[26px] bg-light-surface-container-low border border-light-outline-variant dreamy-stage-glow overflow-hidden flex flex-col justify-between relative">
          {/* Top Stage Mode Switch, Put My Face & Rotate */}
          <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-1.5">
            <div className="inline-flex items-center p-0.5 rounded-full bg-white/92 backdrop-blur-sm border border-light-outline-variant shadow-sm">
              <button
                type="button"
                aria-pressed={tryonMode === 'solo'}
                onClick={() => setTryonMode('solo')}
                className={`px-2.5 py-1 rounded-full font-label text-[12px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  tryonMode === 'solo'
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                獨閃時刻
              </button>
              <button
                type="button"
                aria-pressed={tryonMode === 'duo'}
                onClick={() => setTryonMode('duo')}
                className={`px-2.5 py-1 rounded-full font-label text-[12px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  tryonMode === 'duo'
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                浪漫同框
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Prominent Put My Face On Model Button */}
              <button
                id="my-face-btn"
                type="button"
                onClick={onOpenFaceStudio}
                title="讓虛擬模特換上自己的臉"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-label text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm ${
                  hasActiveFace
                    ? 'bg-light-primary-container text-light-on-primary-container border-light-primary/40'
                    : 'bg-white/95 text-light-on-surface border-light-outline-variant hover:bg-light-primary-container/60'
                }`}
              >
                {hasActiveFace && faceConfig ? (
                  <img
                    src={faceConfig.photoDataUrl}
                    alt="我的臉"
                    className="w-4 h-4 rounded-full object-cover border border-light-primary/50 shrink-0"
                  />
                ) : (
                  <CuteFaceStickerIcon className="w-4 h-4 shrink-0" />
                )}
                <span>{hasActiveFace ? '調整我的臉' : '換上我的臉'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAngleIdx((prev) => (prev + 1) % ANGLE_MODES.length)}
                aria-label={`切換模特角度（目前：${angle.label}）`}
                title={`切換角度：${angle.label}`}
                className="w-8 h-8 rounded-full bg-white/95 border border-light-outline-variant text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  360
                </span>
              </button>
            </div>
          </div>

          {/* Cute Floating Sparkle Stickers Framing the Stage */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-3 z-10 w-6 h-6 animate-dreamy-twinkle drop-shadow-xs"
          >
            <path
              d="M16 3L18.8 13.2L29 16L18.8 18.8L16 29L13.2 18.8L3 16L13.2 13.2L16 3Z"
              fill="#FFF0B3"
              stroke="#C9A227"
              strokeWidth="1.2"
            />
          </svg>
          <svg
            viewBox="0 0 46 28"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 right-3 z-10 w-10 h-6 opacity-90 animate-dreamy-float drop-shadow-xs"
          >
            <path
              d="M10 24H36C40.6 24 44 20.8 44 16.8C44 13.2 41.2 10.3 37.6 9.8C36.3 5.2 32.1 2 27 2C21.5 2 17 5.8 16.1 11.1C11.8 11.8 8.5 15.3 8.5 19.6C8.5 22 9.1 24 10 24Z"
              fill="#FFFFFF"
              stroke="#F3D5E8"
              strokeWidth="2"
            />
            <circle cx="23" cy="15.5" r="1.3" fill="#C23878" />
            <circle cx="30" cy="15.5" r="1.3" fill="#C23878" />
            <path d="M25.2 17.6C26 18.6 27.2 18.6 28 17.6" stroke="#C23878" strokeWidth="1.2" strokeLinecap="round" />
          </svg>

          {/* Solo Model Full-Body Render */}
          {tryonMode === 'solo' ? (
            <div className="w-full h-96 lg:h-[460px] bg-light-surface-container-low overflow-hidden relative">
              <div
                className="w-full h-full transition-transform duration-200 ease-out origin-bottom"
                style={{ transform: `scaleY(${heightRatioScale.toFixed(3)})` }}
              >
                <ModelWithFace
                  src={modelPreviewImg}
                  alt={`個人身形虛擬模特實穿${equippedLook.上衣.name}與${equippedLook.下身.name}`}
                  fallbackLabel={`${equippedLook.上衣.shortName} ＋ ${equippedLook.下身.shortName}`}
                  faceConfig={faceConfig}
                  equippedLook={equippedLook}
                  garmentOverlays={garmentOverlays}
                  hasFullBodyOverride={hasFullBodyOverride}
                  transformClassName={angle.transform}
                />
              </div>

              <PetStageOverlay pet={pet} />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs border border-light-outline-variant font-mono text-[11px] font-medium text-light-on-surface tabular-nums shadow-xs">
                  {profile.gender}・{profile.height}cm・{profile.shape}
                </span>
                {angleIdx !== 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-light-tertiary-container/95 text-light-on-tertiary-container font-mono text-[11px] font-medium shadow-xs">
                    {angle.label}
                  </span>
                )}
              </div>
            </div>
          ) : (
            /* Duo Dress Code Side-by-Side Render */
            <div className="w-full h-96 lg:h-[460px] bg-light-surface-container-low p-2 pt-12 grid grid-cols-2 gap-2 relative">
              <div className="relative rounded-[18px] overflow-hidden bg-light-surface-container h-full border border-white/80">
                <ModelWithFace
                  src={modelPreviewImg}
                  alt="你的穿搭預覽"
                  fallbackLabel="你的穿搭"
                  faceConfig={faceConfig}
                  equippedLook={equippedLook}
                  garmentOverlays={garmentOverlays}
                  hasFullBodyOverride={hasFullBodyOverride}
                />
                <PetStageOverlay pet={pet} compact />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-white/92 font-mono text-[11px] font-medium text-light-on-surface tabular-nums">
                  你・{profile.height}cm
                </span>
              </div>
              <div className="relative rounded-[18px] overflow-hidden bg-light-surface-container h-full border border-white/80">
                <SafeImage
                  src={partner.img}
                  alt={`${partner.role} Dress Code 穿搭預覽`}
                  fallbackLabel={partner.role}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-light-secondary-container/95 font-mono text-[11px] font-medium text-light-on-secondary-container tabular-nums">
                  {partner.role}・{partner.height}cm
                </span>
              </div>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/95 border border-light-outline-variant font-mono text-[10px] font-semibold text-light-primary tabular-nums shadow-sm whitespace-nowrap">
                身高差 {heightDiff >= 0 ? `+${heightDiff}` : heightDiff}cm
              </span>
            </div>
          )}

          {/* Bottom Stage Control Bar */}
          <div className="bg-white/95 border-t border-light-outline-variant px-2.5 py-2 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[12px] font-medium text-light-on-surface-variant tabular-nums">
                OOTD #{String(lookNumber).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onOpenShare}
                aria-label="開啟夢幻穿搭星卡與拍立得"
                title="檢視穿搭星卡 / 匯出拍立得"
                className="w-7 h-7 rounded-full bg-light-surface-container text-light-primary hover:bg-light-primary-container flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  ios_share
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1 flex-wrap justify-end">
              <button
                type="button"
                onClick={onOpenOverlayStudio}
                title="微調自訂去背星裝的疊穿位置與大小"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border font-label text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  hasActiveCutoutOverlay
                    ? 'bg-light-primary-container text-light-on-primary-container border-light-primary/45 pop-btn-soft'
                    : 'bg-white text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low pop-btn-soft'
                }`}
              >
                <CuteHangerIcon className="w-3.5 h-3.5 shrink-0" />
                <span>疊穿微調</span>
              </button>

              <button
                type="button"
                onClick={onOpenPetStudio}
                title="帶著萌寵一起同框試穿"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border font-label text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  pet.preset !== 'none'
                    ? 'bg-light-primary-container/80 text-light-on-primary-container border-light-primary/35 pop-btn-soft'
                    : 'bg-white text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low pop-btn-soft'
                }`}
              >
                <CutePawIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{pet.preset !== 'none' ? pet.name || '萌寵中' : '帶毛孩'}</span>
              </button>

              {tryonMode === 'solo' ? (
                <button
                  type="button"
                  onClick={onOpenBodyTune}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container pop-btn-blue transition-all duration-150 cursor-pointer"
                >
                  <CuteRulerStarIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-label text-[11px] font-semibold whitespace-nowrap">星辰比例尺</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPartnerIdx((prev) => (prev + 1) % DUO_PARTNERS.length)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[11px] font-semibold pop-btn-yellow transition-all duration-150 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    group
                  </span>
                  <span className="whitespace-nowrap">換旅伴：{partner.role}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Quick Swap Item Rail */}
        <div className="col-span-4 lg:col-span-5 flex flex-col gap-2 justify-between" aria-label="穿搭單品插槽">
          {SLOT_ORDER.map((slot) => {
            const item = equippedLook[slot];
            const isSelected = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => handleSlotClick(slot)}
                className={`w-full rounded-[22px] dreamy-card border p-1.5 lg:p-2 flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-3 text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-light-primary ring-2 ring-light-primary/20'
                    : 'border-light-outline-variant hover:border-light-primary/70'
                }`}
              >
                <SafeImage
                  src={item.img}
                  alt={item.name}
                  fallbackLabel={item.shortName}
                  className="w-full h-14 lg:w-16 lg:h-16 object-cover rounded-[14px] bg-light-surface-container shrink-0"
                />
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-label text-[11px] lg:text-[12px] font-semibold ${
                        isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {slot}
                    </span>
                    <span className="hidden lg:inline font-mono text-[10px] text-light-on-surface-variant">
                      輕點換搭
                    </span>
                  </div>
                  <span className="font-body text-[12px] lg:text-[14px] text-light-on-surface leading-tight truncate">
                    {item.shortName}
                  </span>
                  <span className="hidden lg:block font-body text-[11px] text-light-on-surface-variant truncate mt-0.5">
                    {item.brand}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Gender Spectrum Quick Selector */}
      <section
        aria-label="性別與風格光譜切換"
        className="flex items-center justify-between gap-2 rounded-[22px] dreamy-card border border-light-outline-variant px-3.5 py-2"
      >
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
          <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
            模特風格
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          {GENDER_OPTIONS.map((opt) => {
            const active = profile.gender === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectGender(opt.value)}
                className={`px-3 py-1 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                    : 'bg-white/90 text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                {opt.value}
              </button>
            );
          })}
        </div>
      </section>

      {/* Outfit Color Harmony Strip & 4-Season Personal Color Card */}
      <section
        aria-label="全身配色和諧條與四季色彩診斷"
        className="rounded-[22px] dreamy-card border border-light-outline-variant px-3.5 py-2.5 flex flex-col gap-2"
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center -space-x-1.5 shrink-0" aria-label="全身單品色票">
              {colorAnalysis.palette.map((swatch) => (
                <span
                  key={swatch.slot}
                  title={`${swatch.slot}：${swatch.name} (${swatch.hex})`}
                  className="w-6 h-6 rounded-full border-2 border-white shadow-xs"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            <span className="px-2 py-0.5 rounded-full bg-light-primary-container/75 text-light-on-primary-container font-label text-[11px] font-bold whitespace-nowrap">
              {colorAnalysis.harmonyTitle}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenSeasonQuiz}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-label text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeSeasonProfile
                ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                : 'bg-white text-light-primary border border-light-primary/40 hover:bg-light-primary-container/50 pop-btn-soft'
            }`}
          >
            <CuteMagicWandIcon className="w-3.5 h-3.5 shrink-0" />
            <span>
              {activeSeasonProfile
                ? `我的季型：${activeSeasonProfile.shortName}`
                : '四季色彩測驗'}
            </span>
          </button>
        </div>

        <p className="font-body text-[12px] text-light-on-surface-variant leading-snug">
          {colorAnalysis.harmonyNote}
          {colorAnalysis.seasonBonusText && (
            <span className="ml-1.5 font-semibold text-light-primary">
              {colorAnalysis.seasonBonusText}
            </span>
          )}
        </p>
      </section>

      {/* Duo Dress Code Theme & Harmony Bar (visible in 浪漫同框 mode) */}
      {tryonMode === 'duo' && (
        <section
          aria-label="雙人 Dress Code 主題配色"
          className="rounded-[24px] dreamy-card border border-light-outline-variant p-3.5 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
              <span className="font-headline text-[14px] font-bold text-light-on-surface truncate">
                雙人 Dress Code 主題
              </span>
              <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-semibold tabular-nums shrink-0">
                {duoHarmony.score}% 合拍
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsDuoCardOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold pop-btn-primary shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                style
              </span>
              <span>珍藏同框卡</span>
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {DRESS_CODE_THEMES.map((theme) => {
              const selected = theme.id === activeDressCode.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setDressCodeId(theme.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                      : 'bg-white/90 text-light-on-surface border border-light-outline-variant pop-btn-soft'
                  }`}
                >
                  <span className="inline-flex items-center -space-x-1" aria-hidden="true">
                    {theme.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-3 h-3 rounded-full border border-white"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span>{theme.name}</span>
                </button>
              );
            })}
          </div>

          <p className="rounded-[14px] bg-light-surface-container px-3 py-1.5 font-body text-[12px] text-light-on-surface">
            {duoHarmony.verdict}
          </p>
        </section>
      )}

      {/* Wardrobe & Accessories Quick Filter Chips */}
      <section aria-label="衣櫃分類快速切換" className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
        <button
          type="button"
          onClick={onOpenStylist}
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-light-primary-container via-[#FFEBF5] to-light-tertiary-container/80 text-light-on-primary-container border border-light-primary/35 font-label text-[12px] font-semibold dreamy-pill-glow hover:brightness-98 transition-all duration-150 cursor-pointer whitespace-nowrap"
        >
          <CuteMagicWandIcon className="w-4 h-4 shrink-0" />
          <span>星光魔鏡配搭</span>
        </button>

        {CATEGORY_CHIPS.map((chip) => {
          const isSelected = activeCategory === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleCategoryClick(chip.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                  : 'bg-white/95 text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low dreamy-pill-glow'
              }`}
            >
              {chip.renderIcon()}
              <span>{chip.label}</span>
            </button>
          );
        })}
      </section>

      {/* Interactive Quick Swap Item Shelf (expands when a slot or category chip is tapped) */}
      {swapTrayOpen && (
        <section
          aria-label="單品快速替換列"
          className="rounded-[24px] dreamy-card border border-light-outline-variant p-3 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-headline text-[14px] font-bold text-light-on-surface">
                {activeCategory === '全部戰袍'
                  ? `替換「${selectedSlot}」單品`
                  : `${activeCategory}精選`}
              </span>
              <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                {filteredSwapItems.length} 件可試穿
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('closet')}
                className="font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
              >
                打開雲朵衣櫃
              </button>
              <button
                type="button"
                onClick={() => setSwapTrayOpen(false)}
                aria-label="收起單品列"
                className="w-7 h-7 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  keyboard_arrow_up
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {filteredSwapItems.map((item) => {
              const isEquipped = equippedLook[item.slot].id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onEquipItem(item)}
                  className={`shrink-0 w-32 rounded-[18px] p-2 border text-left transition-all duration-150 cursor-pointer flex flex-col gap-1.5 ${
                    isEquipped
                      ? 'bg-light-primary-container/40 border-light-primary'
                      : 'bg-white/85 border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    fallbackLabel={item.shortName}
                    className="w-full h-24 object-cover rounded-[12px] bg-light-surface-container"
                  />
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] text-light-on-surface-variant">
                      {item.slot} {isEquipped ? '· 穿著中' : ''}
                    </span>
                    <span className="font-body text-[12px] font-medium text-light-on-surface truncate">
                      {item.shortName}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Primary Action Row */}
      <section aria-label="穿搭操作" className="grid grid-cols-2 gap-3">
        <button
          id="shuffle-look-btn"
          type="button"
          onClick={onShuffleLook}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/95 text-light-on-surface border-2 border-dashed border-light-primary/50 hover:bg-light-surface-container-low dreamy-pill-glow transition-all duration-150 cursor-pointer"
        >
          <CuteGachaIcon className="w-5 h-5 shrink-0" />
          <span className="font-label text-[14px] font-semibold whitespace-nowrap">星願盲盒穿搭</span>
        </button>

        <button
          id="save-look-btn"
          type="button"
          onClick={onToggleSaveLook}
          className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full font-label text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
            isLookSaved
              ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
              : 'bg-light-primary text-light-on-primary pop-btn-primary'
          }`}
        >
          {isLookSaved ? (
            <CuteBookmarkStarIcon className="w-5 h-5 shrink-0" />
          ) : (
            <CuteSparkleStarIcon className="w-5 h-5 shrink-0" />
          )}
          <span className="whitespace-nowrap">{isLookSaved ? '已收進夢境盒' : '施展定格魔法'}</span>
        </button>
      </section>

      <DuoCardModal
        isOpen={isDuoCardOpen}
        profile={profile}
        partner={partner}
        spot={spot}
        theme={activeDressCode}
        harmonyScore={duoHarmony.score}
        harmonyVerdict={duoHarmony.verdict}
        myPreviewImg={modelPreviewImg}
        faceConfig={faceConfig}
        hasFullBodyOverride={hasFullBodyOverride}
        equippedLook={equippedLook}
        onClose={() => setIsDuoCardOpen(false)}
        onActionSuccess={onNotify}
      />
    </div>
  );
};
