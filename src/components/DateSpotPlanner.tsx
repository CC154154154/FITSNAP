import React, { useState } from 'react';
import { GENERATED_IMAGES, computeOutfitMatchScore } from '../data/fitsnapData';
import {
  BodyProfile,
  DateSpot,
  DayOfWeek,
  EquippedLook,
  PackingExtraItem,
  SavedLook,
  ScheduledDayLook,
  WeeklySchedule,
} from '../types';
import { compressUploadedPhoto } from '../utils/garmentProcessor';
import {
  CuteBookmarkStarIcon,
  CuteCalendarStarIcon,
  CuteMapPinIcon,
  CuteMoonCloudIcon,
} from './CuteIcons';
import { SafeImage } from './SafeImage';
import { WeeklyPlanner } from './WeeklyPlanner';

interface DateSpotPlannerProps {
  spots: DateSpot[];
  activeSpot: DateSpot;
  profile: BodyProfile;
  equippedLook: EquippedLook;
  currentLookCode: string;
  currentPreviewImg: string;
  savedLooks: SavedLook[];
  weeklySchedule: WeeklySchedule;
  packingCheckedIds: string[];
  packingExtras: PackingExtraItem[];
  onSelectSpot: (spotId: string) => void;
  onAddSpot: (spot: DateSpot) => void;
  onDeleteSpot: (spotId: string) => void;
  onLoadSavedLook: (saved: SavedLook) => void;
  onDeleteSavedLook: (id: string) => void;
  onAssignDay: (day: DayOfWeek, entry: ScheduledDayLook) => void;
  onClearDay: (day: DayOfWeek) => void;
  onLoadScheduledLook: (entry: ScheduledDayLook) => void;
  onTogglePackItem: (itemId: string) => void;
  onAddExtraPackingItem: (label: string) => void;
  onToggleExtraPackingItem: (id: string) => void;
  onDeleteExtraPackingItem: (id: string) => void;
  onNotify: (msg: string, icon?: string) => void;
}

const SPOT_TAG_OPTIONS = ['層次', '溫柔', '街頭', '外搭', '鬆弛', '都會', '好走', '輕便'];

export const DateSpotPlanner: React.FC<DateSpotPlannerProps> = ({
  spots,
  activeSpot,
  profile,
  equippedLook,
  currentLookCode,
  currentPreviewImg,
  savedLooks,
  weeklySchedule,
  packingCheckedIds,
  packingExtras,
  onSelectSpot,
  onAddSpot,
  onDeleteSpot,
  onLoadSavedLook,
  onDeleteSavedLook,
  onAssignDay,
  onClearDay,
  onLoadScheduledLook,
  onTogglePackItem,
  onAddExtraPackingItem,
  onToggleExtraPackingItem,
  onDeleteExtraPackingItem,
  onNotify,
}) => {
  const [subView, setSubView] = useState<'spots' | 'calendar'>('spots');
  const [showAddSpotModal, setShowAddSpotModal] = useState(false);

  const [spotName, setSpotName] = useState('');
  const [spotDistrict, setSpotDistrict] = useState('');
  const [spotTemp, setSpotTemp] = useState(23);
  const [spotVibe, setSpotVibe] = useState('微風漫步');
  const [spotAlert, setSpotAlert] = useState('');
  const [spotTags, setSpotTags] = useState<string[]>(['溫柔', '好走']);
  const [spotBanner, setSpotBanner] = useState<string | null>(null);

  const toggleSpotTag = (tag: string) => {
    setSpotTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 4)
    );
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressUploadedPhoto(file, 720);
    setSpotBanner(compressed);
    e.target.value = '';
  };

  const handleCreateSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotName.trim()) return;
    const vibeLabel = spotVibe.trim() || '夢幻漫步';
    const created: DateSpot = {
      id: `custom-spot-${Date.now()}`,
      name: spotName.trim(),
      district: spotDistrict.trim() || '我的私藏地點',
      temp: spotTemp,
      meta: `${spotTemp}°C・${vibeLabel}`,
      alert:
        spotAlert.trim() ||
        `預估 ${spotTemp}°C・建議搭配輕便舒適單品享受「${spotName.trim()}」`,
      vibe: vibeLabel,
      dressCodeTip:
        spotAlert.trim() ||
        `自訂約會地點，依 ${spotTemp}°C 氣溫與「${vibeLabel}」氛圍自由搭配！`,
      recommendedTags: spotTags.length > 0 ? spotTags : ['溫柔', '好走'],
      bannerImg: spotBanner || GENERATED_IMAGES.spotDadaochengCafe,
      isCustom: true,
    };

    onAddSpot(created);
    setSpotName('');
    setSpotDistrict('');
    setSpotTemp(23);
    setSpotVibe('微風漫步');
    setSpotAlert('');
    setSpotTags(['溫柔', '好走']);
    setSpotBanner(null);
    setShowAddSpotModal(false);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Sub-view Switcher + Add Spot CTA */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 rounded-full dreamy-card border border-light-outline-variant">
          <button
            type="button"
            onClick={() => setSubView('spots')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              subView === 'spots'
                ? 'bg-light-secondary-container text-light-on-secondary-container pop-btn-yellow'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <CuteMapPinIcon className="w-4 h-4 shrink-0" />
            <span>約會星光地圖</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView('calendar')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              subView === 'calendar'
                ? 'bg-light-secondary-container text-light-on-secondary-container pop-btn-yellow'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <CuteCalendarStarIcon className="w-4 h-4 shrink-0" />
            <span>一週星曆與打包</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowAddSpotModal(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary transition-all duration-150 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            add_location_alt
          </span>
          <span>新增夢境地點</span>
        </button>
      </div>

      {subView === 'calendar' ? (
        <WeeklyPlanner
          schedule={weeklySchedule}
          savedLooks={savedLooks}
          currentLook={equippedLook}
          currentLookCode={currentLookCode}
          currentSpotName={activeSpot.name}
          currentPreviewImg={currentPreviewImg}
          packingCheckedIds={packingCheckedIds}
          packingExtras={packingExtras}
          onAssignDay={onAssignDay}
          onClearDay={onClearDay}
          onLoadLook={onLoadScheduledLook}
          onTogglePackItem={onTogglePackItem}
          onAddExtraPackingItem={onAddExtraPackingItem}
          onToggleExtraPackingItem={onToggleExtraPackingItem}
          onDeleteExtraPackingItem={onDeleteExtraPackingItem}
          onNotify={onNotify}
        />
      ) : (
        <div className="flex flex-col gap-5">
          {/* Date Spot Header */}
          <section className="rounded-[26px] dreamy-card border border-light-outline-variant p-4 flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-light-secondary-container flex items-center justify-center shrink-0">
              <CuteMapPinIcon className="w-7 h-7" />
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h1 className="font-headline text-[18px] font-bold text-light-on-surface">
                約會踩點與氣溫穿搭診斷
              </h1>
              <p className="font-body text-[12px] text-light-on-surface-variant">
                依據現場氣溫、風勢與你目前的搭配（{equippedLook.上衣.shortName} ＋ {equippedLook.下身.shortName}）即時計算合適度
              </p>
            </div>
          </section>

          {/* Spots List */}
          <section aria-label="熱門約會景點清單" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {spots.map((spot) => {
              const isCurrent = spot.id === activeSpot.id;
              const score = computeOutfitMatchScore(equippedLook, spot, profile.shape);
              return (
                <article
                  key={spot.id}
                  className={`rounded-[26px] dreamy-card border overflow-hidden flex flex-col transition-all duration-150 ${
                    isCurrent
                      ? 'border-light-primary ring-2 ring-light-primary/20'
                      : 'border-light-outline-variant'
                  }`}
                >
                  <div className="relative h-36 bg-light-surface-container-low overflow-hidden">
                    <SafeImage
                      src={spot.bannerImg}
                      alt={spot.name}
                      fallbackLabel={spot.name}
                      fallbackIcon="location_on"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/75 via-light-on-surface/15 to-transparent" />
                    {spot.isCustom && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-white/90 text-light-primary font-label text-[10px] font-semibold">
                          私藏地點
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteSpot(spot.id)}
                          aria-label={`刪除自訂地點 ${spot.name}`}
                          className="w-7 h-7 rounded-full bg-white/90 text-light-on-surface-variant hover:text-light-error flex items-center justify-center cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            delete_outline
                          </span>
                        </button>
                      </div>
                    )}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <div>
                        <p className="font-mono text-[11px] opacity-90">{spot.district}</p>
                        <h2 className="font-headline text-[16px] font-bold leading-tight">{spot.name}</h2>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-semibold tabular-nums shrink-0">
                        {score}% 很可以
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 flex flex-col gap-2.5 flex-1 justify-between">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                        <span>{spot.temp}°C</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.vibe}</span>
                      </div>
                      <p className="font-body text-[12px] text-light-on-surface leading-relaxed">
                        {spot.dressCodeTip}
                      </p>
                      <div className="rounded-[14px] bg-light-surface-container px-2.5 py-1.5 flex items-center gap-1.5">
                        <CuteMoonCloudIcon className="w-4 h-4 shrink-0" />
                        <span className="font-body text-[11px] text-light-on-surface">{spot.alert}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSpot(spot.id)}
                      className={`w-full py-2.5 rounded-full font-label text-[13px] font-semibold transition-all duration-150 cursor-pointer ${
                        isCurrent
                          ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                          : 'bg-light-primary text-light-on-primary pop-btn-primary'
                      }`}
                    >
                      {isCurrent ? '正在夢遊此地 · 回試衣間' : '啟程前往這裡'}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Saved Looks Locker */}
          <section aria-label="夢境盒穿搭收藏" className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <CuteBookmarkStarIcon className="w-5 h-5 shrink-0" />
                <h2 className="font-headline text-[16px] font-bold text-light-on-surface">
                  夢境盒穿搭收藏
                </h2>
              </div>
              <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                {savedLooks.length} 套紀錄
              </span>
            </div>

            {savedLooks.length === 0 ? (
              <div className="rounded-[24px] dreamy-card border border-light-outline-variant p-6 text-center flex flex-col items-center gap-2">
                <CuteBookmarkStarIcon className="w-9 h-9" />
                <p className="font-body text-[13px] text-light-on-surface">
                  尚未收藏任何穿搭，回「星光試衣間」按下「施展定格魔法」就能收進這裡！
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {savedLooks.map((saved) => (
                  <article
                    key={saved.id}
                    className="rounded-[22px] dreamy-card border border-light-outline-variant p-3 flex gap-3 items-center"
                  >
                    <SafeImage
                      src={saved.previewImg}
                      alt={saved.code}
                      fallbackLabel={saved.code}
                      className="w-20 h-24 rounded-[14px] object-cover object-top bg-light-surface-container-low shrink-0"
                    />
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-medium text-light-primary tabular-nums">
                          {saved.code}
                        </span>
                        <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                          {saved.matchScore}%
                        </span>
                      </div>
                      <h3 className="font-headline text-[14px] font-bold text-light-on-surface truncate">
                        {saved.spotName}
                      </h3>
                      <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                        {saved.items.上衣.shortName} · {saved.items.下身.shortName}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <button
                          type="button"
                          onClick={() => onLoadSavedLook(saved)}
                          className="flex-1 py-1.5 px-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-[11px] font-semibold hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors cursor-pointer whitespace-nowrap"
                        >
                          重溫這套魔法
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteSavedLook(saved.id)}
                          aria-label={`刪除 ${saved.code}`}
                          className="w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-error flex items-center justify-center cursor-pointer shrink-0"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            delete_outline
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Add Custom Date Spot Modal */}
      {showAddSpotModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-spot-title"
          className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddSpotModal(false);
          }}
        >
          <form
            onSubmit={handleCreateSpot}
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CuteMapPinIcon className="w-6 h-6 shrink-0" />
                <h2 id="add-spot-title" className="font-headline text-[17px] font-bold text-light-on-surface">
                  新增我的夢境地點
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAddSpotModal(false)}
                aria-label="關閉新增地點視窗"
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="spot-name" className="font-label text-[12px] font-semibold text-light-on-surface">
                地點名稱
              </label>
              <input
                id="spot-name"
                type="text"
                required
                value={spotName}
                onChange={(e) => setSpotName(e.target.value)}
                placeholder="例如：淡水日落海景咖啡廳"
                className="px-3.5 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label htmlFor="spot-district" className="font-label text-[12px] font-semibold text-light-on-surface">
                  地區 / 場景
                </label>
                <input
                  id="spot-district"
                  type="text"
                  value={spotDistrict}
                  onChange={(e) => setSpotDistrict(e.target.value)}
                  placeholder="例如：淡水・海風夕陽"
                  className="px-3 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="spot-vibe" className="font-label text-[12px] font-semibold text-light-on-surface">
                  氛圍風格
                </label>
                <input
                  id="spot-vibe"
                  type="text"
                  value={spotVibe}
                  onChange={(e) => setSpotVibe(e.target.value)}
                  placeholder="例如：浪漫微風"
                  className="px-3 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[12px]">
                <label htmlFor="spot-temp" className="font-label font-semibold text-light-on-surface">
                  預估現場氣溫
                </label>
                <span className="font-mono text-light-primary tabular-nums">{spotTemp}°C</span>
              </div>
              <input
                id="spot-temp"
                type="range"
                min={12}
                max={34}
                value={spotTemp}
                onChange={(e) => setSpotTemp(Number(e.target.value))}
                className="w-full accent-light-primary cursor-pointer"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="spot-alert" className="font-label text-[12px] font-semibold text-light-on-surface">
                天氣 / 穿搭小提醒
              </label>
              <input
                id="spot-alert"
                type="text"
                value={spotAlert}
                onChange={(e) => setSpotAlert(e.target.value)}
                placeholder="例如：傍晚海風較大，建議帶件薄外套"
                className="px-3.5 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                合適風格標籤（最多 4 個）
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SPOT_TAG_OPTIONS.map((tag) => {
                  const active = spotTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleSpotTag(tag)}
                      className={`px-2.5 py-1 rounded-full font-label text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                          : 'bg-white/90 text-light-on-surface-variant border border-light-outline-variant'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-[16px] bg-light-surface-container-low/80 border border-light-outline-variant px-3 py-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {spotBanner ? (
                  <img
                    src={spotBanner}
                    alt="地點預覽"
                    className="w-12 h-9 rounded-[10px] object-cover shrink-0"
                  />
                ) : (
                  <span className="w-9 h-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                    <CuteMapPinIcon className="w-5 h-5" />
                  </span>
                )}
                <span className="font-body text-[12px] text-light-on-surface truncate">
                  {spotBanner ? '已選擇地點風景照' : '上傳地點美照（選填）'}
                </span>
              </div>
              <label className="px-3 py-1.5 rounded-full bg-white border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer shrink-0">
                <span>{spotBanner ? '重選照片' : '挑風景照'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBannerUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary cursor-pointer"
            >
              收進夢境約會地圖
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
