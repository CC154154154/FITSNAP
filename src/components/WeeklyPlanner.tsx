import React, { useMemo, useState } from 'react';
import { DAYS_OF_WEEK, SLOT_ORDER } from '../data/fitsnapData';
import {
  DayOfWeek,
  EquippedLook,
  PackingExtraItem,
  SavedLook,
  ScheduledDayLook,
  WardrobeItem,
  WeeklySchedule,
} from '../types';
import { SafeImage } from './SafeImage';

interface WeeklyPlannerProps {
  schedule: WeeklySchedule;
  savedLooks: SavedLook[];
  currentLook: EquippedLook;
  currentLookCode: string;
  currentSpotName: string;
  currentPreviewImg: string;
  packingCheckedIds: string[];
  packingExtras: PackingExtraItem[];
  onAssignDay: (day: DayOfWeek, entry: ScheduledDayLook) => void;
  onClearDay: (day: DayOfWeek) => void;
  onLoadLook: (entry: ScheduledDayLook) => void;
  onTogglePackItem: (itemId: string) => void;
  onAddExtraPackingItem: (label: string) => void;
  onToggleExtraPackingItem: (id: string) => void;
  onDeleteExtraPackingItem: (id: string) => void;
  onNotify: (msg: string, icon?: string) => void;
}

export const WeeklyPlanner: React.FC<WeeklyPlannerProps> = ({
  schedule,
  savedLooks,
  currentLook,
  currentLookCode,
  currentSpotName,
  currentPreviewImg,
  packingCheckedIds,
  packingExtras,
  onAssignDay,
  onClearDay,
  onLoadLook,
  onTogglePackItem,
  onAddExtraPackingItem,
  onToggleExtraPackingItem,
  onDeleteExtraPackingItem,
  onNotify,
}) => {
  const [pickingDay, setPickingDay] = useState<DayOfWeek | null>(null);
  const [extraInput, setExtraInput] = useState('');

  // Count how many times each top+bottom signature appears this week (duplicate outfit alert)
  const duplicateSignatures = useMemo(() => {
    const counts = new Map<string, number>();
    DAYS_OF_WEEK.forEach((d) => {
      const entry = schedule[d];
      if (!entry) return;
      const sig = `${entry.items.上衣.id}__${entry.items.下身.id}`;
      counts.set(sig, (counts.get(sig) || 0) + 1);
    });
    return counts;
  }, [schedule]);

  // Deduplicated packing list derived from all scheduled days
  const packingWardrobeItems = useMemo(() => {
    const map = new Map<string, { item: WardrobeItem; days: DayOfWeek[] }>();
    DAYS_OF_WEEK.forEach((day) => {
      const entry = schedule[day];
      if (!entry) return;
      SLOT_ORDER.forEach((slot) => {
        const item = entry.items[slot];
        const existing = map.get(item.id);
        if (existing) {
          existing.days.push(day);
        } else {
          map.set(item.id, { item, days: [day] });
        }
      });
    });
    return Array.from(map.values()).sort(
      (a, b) => SLOT_ORDER.indexOf(a.item.slot) - SLOT_ORDER.indexOf(b.item.slot)
    );
  }, [schedule]);

  const scheduledDaysCount = DAYS_OF_WEEK.filter((d) => Boolean(schedule[d])).length;
  const totalPackCount = packingWardrobeItems.length + packingExtras.length;
  const packedCount =
    packingWardrobeItems.filter((p) => packingCheckedIds.includes(p.item.id)).length +
    packingExtras.filter((e) => e.packed).length;
  const packProgress = totalPackCount > 0 ? Math.round((packedCount / totalPackCount) * 100) : 0;

  const handleAssignCurrent = (day: DayOfWeek) => {
    onAssignDay(day, {
      code: currentLookCode,
      spotName: currentSpotName,
      previewImg: currentPreviewImg,
      items: currentLook,
    });
    setPickingDay(null);
  };

  const handleAssignSaved = (day: DayOfWeek, saved: SavedLook) => {
    onAssignDay(day, {
      code: saved.code,
      spotName: saved.spotName,
      previewImg: saved.previewImg,
      items: saved.items,
    });
    setPickingDay(null);
  };

  const handleCopyPackingList = async () => {
    if (totalPackCount === 0) {
      onNotify('請先在週曆排入造型或新增必帶小物喔！', 'luggage');
      return;
    }
    const lines = [
      `🧳 FITSNAP 星旅打包清單（已排 ${scheduledDaysCount} 天穿搭）`,
      ...packingWardrobeItems.map(
        ({ item, days }) =>
          `${packingCheckedIds.includes(item.id) ? '☑' : '☐'} [${item.slot}] ${item.name}（${days.join('、')}）`
      ),
      ...packingExtras.map((e) => `${e.packed ? '☑' : '☐'} [隨身小物] ${e.label}`),
    ];
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onNotify('已複製星旅打包清單！', 'content_copy');
  };

  const handleAddExtra = (e: React.FormEvent) => {
    e.preventDefault();
    const label = extraInput.trim();
    if (!label) return;
    onAddExtraPackingItem(label);
    setExtraInput('');
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Weekly Outfit Calendar */}
      <section aria-label="一週穿搭星曆" className="flex flex-col gap-3">
        <div className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-[17px] font-bold text-light-on-surface">
              一週星光穿搭行事曆
            </h2>
            <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
              已排定 {scheduledDaysCount} / 7 天 · 自動偵測重複穿搭並同步產生打包清單
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const firstEmpty = DAYS_OF_WEEK.find((d) => !schedule[d]) || '週一';
              handleAssignCurrent(firstEmpty);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-[12px] font-semibold pop-btn-primary cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              event_available
            </span>
            <span>速排目前星裝</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DAYS_OF_WEEK.map((day) => {
            const entry = schedule[day];
            const sig = entry ? `${entry.items.上衣.id}__${entry.items.下身.id}` : '';
            const repeatCount = sig ? duplicateSignatures.get(sig) || 0 : 0;

            return (
              <article
                key={day}
                className={`rounded-[22px] bg-light-surface-container-lowest border p-3 flex flex-col gap-2.5 ${
                  entry ? 'border-light-outline-variant' : 'border-dashed border-light-outline/40'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-[14px] font-bold text-light-on-surface">
                    {day}
                  </span>
                  {entry ? (
                    <span className="font-mono text-[11px] text-light-primary tabular-nums">
                      {entry.code}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-light-on-surface-variant">
                      待排入
                    </span>
                  )}
                </div>

                {entry ? (
                  <>
                    <div className="flex gap-2.5 items-center">
                      <SafeImage
                        src={entry.previewImg}
                        alt={`${day} ${entry.code}`}
                        fallbackLabel={day}
                        className="w-14 h-18 rounded-[12px] object-cover object-top bg-light-surface-container-low shrink-0"
                      />
                      <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-headline text-[13px] font-semibold text-light-on-surface truncate">
                          {entry.spotName}
                        </span>
                        <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                          {entry.items.上衣.shortName} · {entry.items.下身.shortName}
                        </span>
                        <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                          {entry.items.飾品.shortName} · {entry.items.鞋履.shortName}
                        </span>
                      </div>
                    </div>

                    {repeatCount > 1 && (
                      <p className="rounded-[12px] bg-light-secondary-container/80 text-light-on-secondary-container px-2.5 py-1 font-body text-[11px]">
                        這套本週登場 {repeatCount} 次，可換件下身更有新鮮感
                      </p>
                    )}

                    <div className="flex items-center gap-1.5 mt-auto pt-1">
                      <button
                        type="button"
                        onClick={() => onLoadLook(entry)}
                        className="flex-1 py-1.5 px-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-[11px] font-semibold hover:bg-light-primary-container hover:text-light-on-primary-container cursor-pointer whitespace-nowrap"
                      >
                        重溫試穿
                      </button>
                      <button
                        type="button"
                        onClick={() => setPickingDay(day)}
                        className="py-1.5 px-2.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        更換
                      </button>
                      <button
                        type="button"
                        onClick={() => onClearDay(day)}
                        aria-label={`清除 ${day} 穿搭`}
                        className="w-7 h-7 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-error flex items-center justify-center cursor-pointer shrink-0"
                      >
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center py-4 gap-2 text-center">
                    <span className="material-symbols-outlined text-2xl text-light-outline/70" aria-hidden="true">
                      calendar_add_on
                    </span>
                    <button
                      type="button"
                      onClick={() => setPickingDay(day)}
                      className="px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-[11px] font-semibold pop-btn-soft cursor-pointer whitespace-nowrap"
                    >
                      寫入本日星裝
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Auto-Generated Travel Packing Checklist */}
      <section
        aria-label="旅行打包清單"
        className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3.5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[17px] font-bold text-light-on-surface">
                星旅打包清單
              </h2>
              <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums">
                {packedCount}/{totalPackCount} 已裝箱（{packProgress}%）
              </span>
            </div>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              自動彙整本週排定穿搭的所有不重複單品，一衣多穿不漏帶
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyPackingList}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[12px] font-semibold pop-btn-yellow cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              content_copy
            </span>
            <span>捎去打包清單</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
          <div
            className="h-full rounded-full bg-light-primary transition-all duration-200"
            style={{ width: `${packProgress}%` }}
          />
        </div>

        {/* Wardrobe Packing Items */}
        {packingWardrobeItems.length === 0 ? (
          <p className="rounded-[16px] bg-light-surface-container-low/60 px-3.5 py-3 font-body text-[12px] text-light-on-surface-variant text-center">
            在上方週曆排入任意一天穿搭，這裡就會自動整理出不重複的打包衣物清單！
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {packingWardrobeItems.map(({ item, days }) => {
              const checked = packingCheckedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTogglePackItem(item.id)}
                  className={`rounded-[16px] border p-2.5 flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                    checked
                      ? 'bg-light-surface-container/60 border-light-primary/40 opacity-75'
                      : 'bg-light-surface-container-low/50 border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] shrink-0 ${
                      checked ? 'text-light-primary' : 'text-light-outline'
                    }`}
                    aria-hidden="true"
                  >
                    {checked ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    fallbackLabel={item.shortName}
                    className="w-10 h-10 rounded-[10px] object-cover shrink-0 bg-light-surface-container"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span
                      className={`font-body text-[13px] font-medium truncate ${
                        checked ? 'line-through text-light-on-surface-variant' : 'text-light-on-surface'
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {item.slot} · 登場 {days.length} 天（{days.join('、')}）
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Custom Travel Essentials */}
        <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
          <span className="font-label text-[12px] font-semibold text-light-on-surface">
            隨身小物備忘
          </span>
          <form onSubmit={handleAddExtra} className="flex gap-2">
            <input
              type="text"
              value={extraInput}
              onChange={(e) => setExtraInput(e.target.value)}
              placeholder="新增隨身小物（例如：行動電源、香氛、摺疊傘）"
              aria-label="新增打包隨身小物"
              className="flex-1 px-3.5 py-2 rounded-full bg-light-surface-container-low/70 border border-light-outline-variant text-[12px] text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-[12px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer shrink-0 whitespace-nowrap"
            >
              收入行囊
            </button>
          </form>

          {packingExtras.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {packingExtras.map((extra) => (
                <div
                  key={extra.id}
                  className={`inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full border text-[12px] ${
                    extra.packed
                      ? 'bg-light-surface-container border-light-primary/40 text-light-on-surface-variant'
                      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleExtraPackingItem(extra.id)}
                    className="inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px] text-light-primary" aria-hidden="true">
                      {extra.packed ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <span className={extra.packed ? 'line-through' : ''}>{extra.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteExtraPackingItem(extra.id)}
                    aria-label={`移除 ${extra.label}`}
                    className="w-5 h-5 rounded-full hover:bg-light-surface-container-lowest flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pick Look for Day Modal */}
      {pickingDay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pick-day-title"
          className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickingDay(null);
          }}
        >
          <div className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3.5 shadow-xl max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 id="pick-day-title" className="font-headline text-[16px] font-bold text-light-on-surface">
                為「{pickingDay}」挑選星光穿搭
              </h3>
              <button
                type="button"
                onClick={() => setPickingDay(null)}
                aria-label="關閉選單"
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAssignCurrent(pickingDay)}
              className="w-full rounded-[18px] bg-light-primary-container/50 border border-light-primary p-3 flex items-center gap-3 text-left cursor-pointer hover:bg-light-primary-container/80 transition-colors"
            >
              <SafeImage
                src={currentPreviewImg}
                alt="目前試穿造型"
                fallbackLabel={currentLookCode}
                className="w-14 h-16 rounded-[12px] object-cover object-top shrink-0"
              />
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-mono text-[11px] text-light-primary font-semibold">
                  目前試衣間造型 · {currentLookCode}
                </span>
                <span className="font-headline text-[14px] font-bold text-light-on-surface truncate">
                  {currentSpotName}
                </span>
                <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                  {currentLook.上衣.shortName} ＋ {currentLook.下身.shortName}
                </span>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold shrink-0 whitespace-nowrap">
                排入這套
              </span>
            </button>

            {savedLooks.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  或從夢境盒收藏挑選
                </span>
                {savedLooks.map((saved) => (
                  <button
                    key={saved.id}
                    type="button"
                    onClick={() => handleAssignSaved(pickingDay, saved)}
                    className="w-full rounded-[18px] bg-light-surface-container-low/70 border border-light-outline-variant p-2.5 flex items-center gap-3 text-left hover:border-light-primary transition-colors cursor-pointer"
                  >
                    <SafeImage
                      src={saved.previewImg}
                      alt={saved.code}
                      fallbackLabel={saved.code}
                      className="w-12 h-14 rounded-[10px] object-cover object-top shrink-0"
                    />
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-mono text-[11px] text-light-primary">{saved.code}</span>
                      <span className="font-headline text-[13px] font-bold text-light-on-surface truncate">
                        {saved.spotName}
                      </span>
                      <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                        {saved.items.上衣.shortName} · {saved.items.下身.shortName}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] font-semibold shrink-0 whitespace-nowrap">
                      選用
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
