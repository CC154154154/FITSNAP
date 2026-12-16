import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AiStylistSheet } from './components/AiStylistSheet';
import { BodyTuneSheet } from './components/BodyTuneSheet';
import { BottomNav } from './components/BottomNav';
import { CommunityLookbook } from './components/CommunityLookbook';
import { DateSpotPlanner } from './components/DateSpotPlanner';
import { DreamyBackdrop } from './components/DreamyBackdrop';
import { FaceStudioModal } from './components/FaceStudioModal';
import { GarmentOverlayModal } from './components/GarmentOverlayModal';
import { Header } from './components/Header';
import { PetStudioModal } from './components/PetStudioModal';
import { SeasonColorModal } from './components/SeasonColorModal';
import { ShareLookModal } from './components/ShareLookModal';
import { Toast } from './components/Toast';
import { TryOnHome } from './components/TryOnHome';
import { WardrobeCloset } from './components/WardrobeCloset';
import {
  CITY_WEATHER_PRESETS,
  COMMUNITY_LOOKS,
  DATE_SPOTS,
  DEFAULT_EQUIPPED_LOOK,
  DEFAULT_GARMENT_OVERLAYS,
  INITIAL_PROFILES,
  INITIAL_WARDROBE,
  SEASON_COLOR_PROFILES,
  computeOutfitMatchScore,
  resolveModelPreviewImage,
} from './data/fitsnapData';
import {
  ActiveTab,
  BodyProfile,
  BodyShape,
  CommunityLook,
  DateSpot,
  DayOfWeek,
  EquippedLook,
  FaceConfig,
  FitPreference,
  GarmentOverlayMap,
  GenderIdentity,
  LiveWeatherInfo,
  PackingExtraItem,
  PetCompanionConfig,
  SavedLook,
  ScheduledDayLook,
  SeasonColorType,
  StylistRecommendation,
  WardrobeItem,
  WeeklySchedule,
} from './types';

const STORAGE_KEYS = {
  profile: 'fitsnap_profile_v2',
  wardrobe: 'fitsnap_wardrobe_v2',
  savedLooks: 'fitsnap_saved_looks_v1',
  likedCommunity: 'fitsnap_liked_community_v1',
  weeklySchedule: 'fitsnap_weekly_schedule_v1',
  packingChecked: 'fitsnap_packing_checked_v1',
  packingExtras: 'fitsnap_packing_extras_v1',
  faceConfig: 'fitsnap_face_config_v1',
  petConfig: 'fitsnap_pet_v1',
  customSpots: 'fitsnap_custom_spots_v1',
  customCommunity: 'fitsnap_custom_community_v1',
  garmentOverlays: 'fitsnap_garment_overlays_v1',
  seasonColor: 'fitsnap_season_color_v1',
};

const DEFAULT_PET: PetCompanionConfig = {
  preset: 'none',
  name: '布丁',
  side: 'right',
  scale: 100,
  accessory: 'none',
  customPhotoDataUrl: null,
};

const DEFAULT_PACKING_EXTRAS: PackingExtraItem[] = [
  { id: 'ex-1', label: '行動電源', packed: false },
  { id: 'ex-2', label: '隨身香氛', packed: false },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('tryon');
  const [profileIdx, setProfileIdx] = useState(0);
  const [customProfile, setCustomProfile] = useState<BodyProfile>(() => {
    const stored = readStorage<BodyProfile>(STORAGE_KEYS.profile, INITIAL_PROFILES[0]);
    const rawGender = (stored as { gender?: string }).gender;
    const normalizedGender: GenderIdentity =
      rawGender === '男性'
        ? '男性'
        : rawGender === '中性風格' || rawGender === '第三性'
        ? '中性風格'
        : '女性';
    return {
      ...INITIAL_PROFILES[0],
      ...stored,
      gender: normalizedGender,
      label: `${normalizedGender}・${stored.shape || INITIAL_PROFILES[0].shape}・${stored.height || INITIAL_PROFILES[0].height}cm`,
    };
  });
  const [customModelPhoto, setCustomModelPhoto] = useState<string | null>(null);
  const [faceConfig, setFaceConfig] = useState<FaceConfig | null>(() =>
    readStorage<FaceConfig | null>(STORAGE_KEYS.faceConfig, null)
  );
  const [petConfig, setPetConfig] = useState<PetCompanionConfig>(() => {
    const stored = readStorage<PetCompanionConfig>(STORAGE_KEYS.petConfig, DEFAULT_PET);
    return {
      ...DEFAULT_PET,
      ...stored,
      accessory: stored.accessory || 'none',
    };
  });
  const [garmentOverlays, setGarmentOverlays] = useState<GarmentOverlayMap>(() => {
    const stored = readStorage<Partial<GarmentOverlayMap>>(STORAGE_KEYS.garmentOverlays, {});
    return {
      上衣: { ...DEFAULT_GARMENT_OVERLAYS.上衣, ...stored.上衣 },
      下身: { ...DEFAULT_GARMENT_OVERLAYS.下身, ...stored.下身 },
      飾品: { ...DEFAULT_GARMENT_OVERLAYS.飾品, ...stored.飾品 },
      鞋履: { ...DEFAULT_GARMENT_OVERLAYS.鞋履, ...stored.鞋履 },
    };
  });
  const [seasonColor, setSeasonColor] = useState<SeasonColorType | null>(() =>
    readStorage<SeasonColorType | null>(STORAGE_KEYS.seasonColor, null)
  );
  const [liveWeather, setLiveWeather] = useState<LiveWeatherInfo | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [selectedWeatherCity, setSelectedWeatherCity] = useState(CITY_WEATHER_PRESETS[0].name);
  const [customSpots, setCustomSpots] = useState<DateSpot[]>(() =>
    readStorage<DateSpot[]>(STORAGE_KEYS.customSpots, [])
  );
  const [customCommunityLooks, setCustomCommunityLooks] = useState<CommunityLook[]>(() =>
    readStorage<CommunityLook[]>(STORAGE_KEYS.customCommunity, [])
  );
  const [spotIdx, setSpotIdx] = useState(0);
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(() =>
    readStorage<WardrobeItem[]>(STORAGE_KEYS.wardrobe, INITIAL_WARDROBE)
  );
  const [equippedLook, setEquippedLook] = useState<EquippedLook>(DEFAULT_EQUIPPED_LOOK);
  const [lookNumber, setLookNumber] = useState(4);
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() =>
    readStorage<SavedLook[]>(STORAGE_KEYS.savedLooks, [])
  );
  const [likedCommunity, setLikedCommunity] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.likedCommunity, [])
  );
  const [weeklySchedule, setWeeklySchedule] = useState<WeeklySchedule>(() =>
    readStorage<WeeklySchedule>(STORAGE_KEYS.weeklySchedule, {})
  );
  const [packingCheckedIds, setPackingCheckedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.packingChecked, [])
  );
  const [packingExtras, setPackingExtras] = useState<PackingExtraItem[]>(() =>
    readStorage<PackingExtraItem[]>(STORAGE_KEYS.packingExtras, DEFAULT_PACKING_EXTRAS)
  );
  const [isBodyTuneOpen, setIsBodyTuneOpen] = useState(false);
  const [isFaceStudioOpen, setIsFaceStudioOpen] = useState(false);
  const [isPetStudioOpen, setIsPetStudioOpen] = useState(false);
  const [isOverlayStudioOpen, setIsOverlayStudioOpen] = useState(false);
  const [isSeasonQuizOpen, setIsSeasonQuizOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; icon?: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, icon = 'check_circle') => {
    setToast({ message, icon });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(customProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [customProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wardrobe, JSON.stringify(wardrobe));
    } catch {
      // Ignore storage quota errors
    }
  }, [wardrobe]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedLooks, JSON.stringify(savedLooks));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedLooks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.likedCommunity, JSON.stringify(likedCommunity));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedCommunity]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.weeklySchedule, JSON.stringify(weeklySchedule));
    } catch {
      // Ignore storage quota errors
    }
  }, [weeklySchedule]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.packingChecked, JSON.stringify(packingCheckedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [packingCheckedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.packingExtras, JSON.stringify(packingExtras));
    } catch {
      // Ignore storage quota errors
    }
  }, [packingExtras]);

  useEffect(() => {
    try {
      if (faceConfig) {
        localStorage.setItem(STORAGE_KEYS.faceConfig, JSON.stringify(faceConfig));
      } else {
        localStorage.removeItem(STORAGE_KEYS.faceConfig);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [faceConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.petConfig, JSON.stringify(petConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [petConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customSpots, JSON.stringify(customSpots));
    } catch {
      // Ignore storage quota errors
    }
  }, [customSpots]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customCommunity, JSON.stringify(customCommunityLooks));
    } catch {
      // Ignore storage quota errors
    }
  }, [customCommunityLooks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.garmentOverlays, JSON.stringify(garmentOverlays));
    } catch {
      // Ignore storage quota errors
    }
  }, [garmentOverlays]);

  useEffect(() => {
    try {
      if (seasonColor) {
        localStorage.setItem(STORAGE_KEYS.seasonColor, JSON.stringify(seasonColor));
      } else {
        localStorage.removeItem(STORAGE_KEYS.seasonColor);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [seasonColor]);

  const allSpots = useMemo(() => [...customSpots, ...DATE_SPOTS], [customSpots]);
  const allCommunityLooks = useMemo(
    () => [...customCommunityLooks, ...COMMUNITY_LOOKS],
    [customCommunityLooks]
  );
  const activeSpot = allSpots[spotIdx % allSpots.length] || DATE_SPOTS[0];
  const currentMatchScore = useMemo(
    () => computeOutfitMatchScore(equippedLook, activeSpot, customProfile.shape),
    [equippedLook, activeSpot, customProfile.shape]
  );
  const currentPreviewImg =
    customModelPhoto || resolveModelPreviewImage(equippedLook, customProfile.gender);
  const currentLookCode = `OOTD #${String(lookNumber).padStart(2, '0')}`;
  const currentLookSignature = `${equippedLook.上衣.id}-${equippedLook.下身.id}-${equippedLook.飾品.id}-${equippedLook.鞋履.id}-${activeSpot.id}`;

  const isCurrentLookSaved = useMemo(
    () =>
      savedLooks.some(
        (s) =>
          `${s.items.上衣.id}-${s.items.下身.id}-${s.items.飾品.id}-${s.items.鞋履.id}-${s.spotId}` ===
          currentLookSignature
      ),
    [savedLooks, currentLookSignature]
  );

  const incrementWearForItems = useCallback((itemIds: string[]) => {
    const idSet = new Set(itemIds);
    setWardrobe((prev) =>
      prev.map((w) =>
        idSet.has(w.id)
          ? { ...w, wearCount: (w.wearCount ?? 0) + 1, lastWornDaysAgo: 0 }
          : w
      )
    );
  }, []);

  const handleCycleProfile = () => {
    const nextIdx = (profileIdx + 1) % INITIAL_PROFILES.length;
    setProfileIdx(nextIdx);
    const next = INITIAL_PROFILES[nextIdx];
    setCustomProfile(next);
    showToast(`已切換風格身形：${next.label}`, 'accessibility_new');
  };

  const handleSelectGender = (gender: GenderIdentity) => {
    setCustomProfile((prev) => ({
      ...prev,
      gender,
      label: `${gender}・${prev.shape}・${prev.height}cm`,
    }));
    showToast(`已切換為「${gender}」模特風格`, 'auto_awesome');
  };

  const handleApplyBodyTune = (updated: {
    gender: GenderIdentity;
    height: number;
    weight: number;
    shape: BodyShape;
    fit: FitPreference;
  }) => {
    setCustomProfile({
      id: 'custom',
      label: `${updated.gender}・${updated.shape}・${updated.height}cm`,
      gender: updated.gender,
      height: updated.height,
      weight: updated.weight,
      shape: updated.shape,
      fit: updated.fit,
    });
    showToast(`已喚醒比例：${updated.gender}・${updated.shape}・${updated.height}cm`, 'straighten');
  };

  const handleCycleSpot = () => {
    const nextIdx = (spotIdx + 1) % allSpots.length;
    setSpotIdx(nextIdx);
    showToast(`切換約會地點：${allSpots[nextIdx].name}`, 'location_on');
  };

  const handleFetchLiveWeather = async (cityName: string) => {
    const preset =
      CITY_WEATHER_PRESETS.find((c) => c.name === cityName) || CITY_WEATHER_PRESETS[0];
    setSelectedWeatherCity(preset.name);
    setWeatherLoading(true);
    try {
      const res = await fetch(
        `/api/weather?lat=${preset.lat}&lon=${preset.lon}&city=${encodeURIComponent(preset.name)}`
      );
      if (!res.ok) {
        throw new Error('weather_unavailable');
      }
      const data = (await res.json()) as LiveWeatherInfo;
      setLiveWeather(data);
      showToast(
        `已同步${data.city}即時氣象：${data.temp}°C・${data.conditionLabel}`,
        'partly_cloudy_day'
      );
    } catch {
      showToast('暫時無法連線即時氣象服務，先顯示景點參考氣溫', 'cloud_off');
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleEquipItem = (item: WardrobeItem) => {
    setEquippedLook((prev) => ({
      ...prev,
      [item.slot]: item,
    }));
    showToast(`已換上「${item.shortName}」`, 'checkroom');
  };

  const handleShuffleLook = () => {
    const tops = wardrobe.filter((w) => w.slot === '上衣');
    const bottoms = wardrobe.filter((w) => w.slot === '下身');
    const accs = wardrobe.filter((w) => w.slot === '飾品');
    const shoes = wardrobe.filter((w) => w.slot === '鞋履');

    const pickDifferent = (list: WardrobeItem[], currentId: string) => {
      if (list.length <= 1) return list[0];
      const pool = list.filter((i) => i.id !== currentId);
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const nextNum = (lookNumber % 12) + 1;
    setEquippedLook((prev) => ({
      上衣: pickDifferent(tops, prev.上衣.id),
      下身: pickDifferent(bottoms, prev.下身.id),
      飾品: pickDifferent(accs, prev.飾品.id),
      鞋履: pickDifferent(shoes, prev.鞋履.id),
    }));
    setLookNumber(nextNum);
    showToast(`已抽出新戰袍 OOTD #${String(nextNum).padStart(2, '0')}`, 'casino');
  };

  const handleToggleSaveLook = () => {
    if (isCurrentLookSaved) {
      setSavedLooks((prev) =>
        prev.filter(
          (s) =>
            `${s.items.上衣.id}-${s.items.下身.id}-${s.items.飾品.id}-${s.items.鞋履.id}-${s.spotId}` !==
            currentLookSignature
        )
      );
      showToast('已從約會戰袍收藏移除', 'bookmark_remove');
      return;
    }

    const newSaved: SavedLook = {
      id: `look-${Date.now()}`,
      code: currentLookCode,
      spotId: activeSpot.id,
      spotName: activeSpot.name,
      matchScore: currentMatchScore,
      profileSummary: `${customProfile.gender}・${customProfile.height}cm・${customProfile.shape}`,
      previewImg: currentPreviewImg,
      items: equippedLook,
      savedAt: new Date().toISOString(),
    };

    setSavedLooks((prev) => [newSaved, ...prev]);
    incrementWearForItems([
      equippedLook.上衣.id,
      equippedLook.下身.id,
      equippedLook.飾品.id,
      equippedLook.鞋履.id,
    ]);
    showToast(`已收進夢境盒 ${newSaved.code}，並更新衣櫃實穿紀錄！`, 'bookmark_added');
  };

  const handleApplyCommunityLook = (look: CommunityLook) => {
    const findOrFallback = (id: string, slotFallback: WardrobeItem) =>
      wardrobe.find((w) => w.id === id) || slotFallback;

    setEquippedLook((prev) => ({
      上衣: findOrFallback(look.itemIds.上衣, prev.上衣),
      下身: findOrFallback(look.itemIds.下身, prev.下身),
      飾品: findOrFallback(look.itemIds.飾品, prev.飾品),
      鞋履: findOrFallback(look.itemIds.鞋履, prev.鞋履),
    }));

    const matchingSpotIdx = allSpots.findIndex((s) => s.name === look.spotName);
    if (matchingSpotIdx >= 0) {
      setSpotIdx(matchingSpotIdx);
    }
    setLookNumber((prev) => (prev % 12) + 1);
    setActiveTab('tryon');
    showToast(`已套用 ${look.creator} 的「${look.vibe}」`, 'auto_awesome');
  };

  const handleApplyStylistRec = (rec: StylistRecommendation) => {
    const findOrFallback = (id: string, slotFallback: WardrobeItem) =>
      wardrobe.find((w) => w.id === id) || slotFallback;

    setEquippedLook((prev) => ({
      上衣: findOrFallback(rec.topId, prev.上衣),
      下身: findOrFallback(rec.bottomId, prev.下身),
      飾品: findOrFallback(rec.accessoryId, prev.飾品),
      鞋履: findOrFallback(rec.shoeId, prev.鞋履),
    }));
    setLookNumber((prev) => (prev % 12) + 1);
    showToast(`已換上 AI 造型師推薦「${rec.title}」`, 'auto_awesome');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#FFF6FB] via-[#EDF5FF] to-[#FFF9E3] text-light-on-surface relative overflow-x-hidden">
      <DreamyBackdrop />
      <Toast message={toast?.message ?? null} icon={toast?.icon} />

      <Header
        profile={customProfile}
        faceConfig={faceConfig}
        onCycleProfile={handleCycleProfile}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedLooks.length}
      />

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 pt-3 pb-24 lg:pb-10">
        {activeTab === 'tryon' && (
          <TryOnHome
            profile={customProfile}
            spot={activeSpot}
            equippedLook={equippedLook}
            wardrobe={wardrobe}
            lookNumber={lookNumber}
            isLookSaved={isCurrentLookSaved}
            customModelPhoto={customModelPhoto}
            faceConfig={faceConfig}
            pet={petConfig}
            garmentOverlays={garmentOverlays}
            seasonColor={seasonColor}
            liveWeather={liveWeather}
            weatherLoading={weatherLoading}
            selectedWeatherCity={selectedWeatherCity}
            onSelectGender={handleSelectGender}
            onCycleSpot={handleCycleSpot}
            onFetchLiveWeather={handleFetchLiveWeather}
            onClearLiveWeather={() => {
              setLiveWeather(null);
              showToast('已切回景點預設氣候提醒', 'location_on');
            }}
            onOpenBodyTune={() => setIsBodyTuneOpen(true)}
            onOpenFaceStudio={() => setIsFaceStudioOpen(true)}
            onOpenPetStudio={() => setIsPetStudioOpen(true)}
            onOpenOverlayStudio={() => setIsOverlayStudioOpen(true)}
            onOpenSeasonQuiz={() => setIsSeasonQuizOpen(true)}
            onOpenShare={() => setIsShareOpen(true)}
            onOpenStylist={() => setIsStylistOpen(true)}
            onNotify={showToast}
            onEquipItem={handleEquipItem}
            onShuffleLook={handleShuffleLook}
            onToggleSaveLook={handleToggleSaveLook}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'closet' && (
          <WardrobeCloset
            wardrobe={wardrobe}
            equippedLook={equippedLook}
            onEquipAndView={(item) => {
              handleEquipItem(item);
              setActiveTab('tryon');
            }}
            onToggleFavorite={(id) =>
              setWardrobe((prev) =>
                prev.map((w) => (w.id === id ? { ...w, isFavorite: !w.isFavorite } : w))
              )
            }
            onAddItem={(item) => {
              setWardrobe((prev) => [item, ...prev]);
              showToast(
                item.cutoutOverlayImg
                  ? `已去背平面化「${item.shortName}」，換上就能直接疊穿在模特身上！`
                  : `已將「${item.shortName}」收入雲朵衣櫃`,
                'add_circle'
              );
            }}
            onLogWear={(itemId) => {
              incrementWearForItems([itemId]);
              const found = wardrobe.find((w) => w.id === itemId);
              showToast(`已記錄「${found?.shortName || '單品'}」今日實穿 +1`, 'insights');
            }}
          />
        )}

        {activeTab === 'spots' && (
          <DateSpotPlanner
            spots={allSpots}
            activeSpot={activeSpot}
            profile={customProfile}
            equippedLook={equippedLook}
            currentLookCode={currentLookCode}
            currentPreviewImg={currentPreviewImg}
            savedLooks={savedLooks}
            weeklySchedule={weeklySchedule}
            packingCheckedIds={packingCheckedIds}
            packingExtras={packingExtras}
            onSelectSpot={(id) => {
              const idx = allSpots.findIndex((s) => s.id === id);
              if (idx >= 0) {
                setSpotIdx(idx);
                showToast(`已啟程前往：${allSpots[idx].name}`, 'location_on');
              }
              setActiveTab('tryon');
            }}
            onAddSpot={(spot) => {
              setCustomSpots((prev) => [spot, ...prev]);
              setSpotIdx(0);
              showToast(`已將「${spot.name}」收進夢境約會地圖`, 'add_location_alt');
            }}
            onDeleteSpot={(spotId) => {
              setCustomSpots((prev) => prev.filter((s) => s.id !== spotId));
              setSpotIdx(0);
              showToast('已移除自訂地點', 'delete_outline');
            }}
            onLoadSavedLook={(saved) => {
              setEquippedLook(saved.items);
              const idx = allSpots.findIndex((s) => s.id === saved.spotId);
              if (idx >= 0) setSpotIdx(idx);
              setActiveTab('tryon');
              showToast(`已載入 ${saved.code}`, 'checkroom');
            }}
            onDeleteSavedLook={(id) => {
              setSavedLooks((prev) => prev.filter((s) => s.id !== id));
              showToast('已刪除收藏紀錄', 'delete_outline');
            }}
            onAssignDay={(day: DayOfWeek, entry: ScheduledDayLook) => {
              setWeeklySchedule((prev) => ({ ...prev, [day]: entry }));
              incrementWearForItems([
                entry.items.上衣.id,
                entry.items.下身.id,
                entry.items.飾品.id,
                entry.items.鞋履.id,
              ]);
              showToast(`已將 ${entry.code} 排入「${day}」並更新打包清單`, 'calendar_month');
            }}
            onClearDay={(day: DayOfWeek) => {
              setWeeklySchedule((prev) => {
                const next = { ...prev };
                delete next[day];
                return next;
              });
              showToast(`已清除「${day}」穿搭排程`, 'event_busy');
            }}
            onLoadScheduledLook={(entry: ScheduledDayLook) => {
              setEquippedLook(entry.items);
              setActiveTab('tryon');
              showToast(`已重溫 ${entry.code}`, 'checkroom');
            }}
            onTogglePackItem={(itemId: string) => {
              setPackingCheckedIds((prev) =>
                prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
              );
            }}
            onAddExtraPackingItem={(label: string) => {
              setPackingExtras((prev) => [
                ...prev,
                { id: `ex-${Date.now()}`, label, packed: false },
              ]);
              showToast(`已將「${label}」收入行囊`, 'luggage');
            }}
            onToggleExtraPackingItem={(id: string) => {
              setPackingExtras((prev) =>
                prev.map((e) => (e.id === id ? { ...e, packed: !e.packed } : e))
              );
            }}
            onDeleteExtraPackingItem={(id: string) => {
              setPackingExtras((prev) => prev.filter((e) => e.id !== id));
            }}
            onNotify={showToast}
          />
        )}

        {activeTab === 'community' && (
          <CommunityLookbook
            looks={allCommunityLooks}
            spots={allSpots}
            profile={customProfile}
            activeSpot={activeSpot}
            equippedLook={equippedLook}
            currentPreviewImg={currentPreviewImg}
            wardrobe={wardrobe}
            likedIds={likedCommunity}
            onToggleLike={(id) =>
              setLikedCommunity((prev) =>
                prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
              )
            }
            onApplyCommunityLook={handleApplyCommunityLook}
            onAddCommunityLook={(look) => {
              setCustomCommunityLooks((prev) => [look, ...prev]);
              showToast(`已將「${look.vibe}」點亮發布到靈感星海！`, 'auto_awesome');
            }}
            onDeleteCommunityLook={(lookId) => {
              setCustomCommunityLooks((prev) => prev.filter((l) => l.id !== lookId));
              showToast('已刪除你發布的靈感貼文', 'delete_outline');
            }}
          />
        )}
      </main>

      <BodyTuneSheet
        isOpen={isBodyTuneOpen}
        profile={customProfile}
        customModelPhoto={customModelPhoto}
        hasCustomFace={Boolean(faceConfig?.enabled && faceConfig.photoDataUrl)}
        onChangeModelPhoto={(photo) => {
          setCustomModelPhoto(photo);
          showToast(photo ? '已套用你的個人全身照' : '已恢復預設虛擬模特', 'photo_camera');
        }}
        onOpenFaceStudio={() => setIsFaceStudioOpen(true)}
        onClose={() => setIsBodyTuneOpen(false)}
        onApply={handleApplyBodyTune}
      />

      <FaceStudioModal
        isOpen={isFaceStudioOpen}
        modelPreviewImg={resolveModelPreviewImage(equippedLook, customProfile.gender)}
        faceConfig={faceConfig}
        onSaveFace={(next) => {
          if (next?.photoDataUrl && next.enabled && customModelPhoto) {
            setCustomModelPhoto(null);
          }
          setFaceConfig(next);
          showToast(
            next?.photoDataUrl && next.enabled
              ? '已定格你的星光臉！換穿任意單品都會跟著走喔'
              : next
              ? '已暫時隱藏自訂臉部'
              : '已恢復預設虛擬模特臉孔',
            'face'
          );
        }}
        onClose={() => setIsFaceStudioOpen(false)}
      />

      <PetStudioModal
        isOpen={isPetStudioOpen}
        pet={petConfig}
        onSavePet={(next) => {
          setPetConfig(next);
          showToast(
            next.preset === 'none'
              ? '已先讓毛孩去休息囉'
              : `已帶著「${next.name || '萌寵'}」一起進試衣間同框！`,
            'pets'
          );
        }}
        onClose={() => setIsPetStudioOpen(false)}
      />

      <GarmentOverlayModal
        isOpen={isOverlayStudioOpen}
        modelPreviewImg={resolveModelPreviewImage(equippedLook, customProfile.gender)}
        faceConfig={faceConfig}
        equippedLook={equippedLook}
        wardrobe={wardrobe}
        overlays={garmentOverlays}
        onSaveOverlays={(next) => {
          setGarmentOverlays(next);
          showToast('已套用去背星裝疊穿位置與比例！', 'checkroom');
        }}
        onEquipItem={handleEquipItem}
        onGoToClosetUpload={() => setActiveTab('closet')}
        onClose={() => setIsOverlayStudioOpen(false)}
      />

      <SeasonColorModal
        isOpen={isSeasonQuizOpen}
        currentSeason={seasonColor}
        onSaveSeason={(next) => {
          setSeasonColor(next);
          showToast(
            next
              ? `已設定命定季型：${SEASON_COLOR_PROFILES[next].name}`
              : '已清除四季色彩設定',
            'palette'
          );
        }}
        onClose={() => setIsSeasonQuizOpen(false)}
      />

      <ShareLookModal
        isOpen={isShareOpen}
        lookNumber={lookNumber}
        matchScore={currentMatchScore}
        previewImg={currentPreviewImg}
        faceConfig={faceConfig}
        pet={petConfig}
        garmentOverlays={garmentOverlays}
        hasFullBodyOverride={Boolean(customModelPhoto)}
        profile={customProfile}
        spot={activeSpot}
        equippedLook={equippedLook}
        onClose={() => setIsShareOpen(false)}
        onCopied={(msg) =>
          showToast(msg || '已複製穿搭清單，可直接貼給約會對象！', 'content_copy')
        }
      />

      <AiStylistSheet
        isOpen={isStylistOpen}
        profile={customProfile}
        spot={activeSpot}
        wardrobe={wardrobe}
        onClose={() => setIsStylistOpen(false)}
        onApplyRecommendation={handleApplyStylistRec}
      />

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedLooks.length}
      />
    </div>
  );
}
