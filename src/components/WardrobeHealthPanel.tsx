import React, { useMemo } from 'react';
import { SLOT_ORDER } from '../data/fitsnapData';
import { WardrobeItem, WardrobeSlot } from '../types';
import { SafeImage } from './SafeImage';

interface WardrobeHealthPanelProps {
  wardrobe: WardrobeItem[];
  onLogWear: (itemId: string) => void;
  onAwakenAndTryOn: (item: WardrobeItem) => void;
}

export const WardrobeHealthPanel: React.FC<WardrobeHealthPanelProps> = ({
  wardrobe,
  onLogWear,
  onAwakenAndTryOn,
}) => {
  const stats = useMemo(() => {
    const total = wardrobe.length;
    const wornItems = wardrobe.filter((w) => (w.wearCount ?? 0) > 0);
    const utilization = total > 0 ? Math.round((wornItems.length / total) * 100) : 0;
    const totalWears = wardrobe.reduce((sum, w) => sum + (w.wearCount ?? 0), 0);

    const byWearDesc = [...wardrobe].sort((a, b) => (b.wearCount ?? 0) - (a.wearCount ?? 0));
    const mvpItem = byWearDesc[0] || null;
    const sleepingItems = [...wardrobe]
      .filter((w) => (w.wearCount ?? 0) <= 2)
      .sort((a, b) => (a.wearCount ?? 0) - (b.wearCount ?? 0));

    const slotCounts = SLOT_ORDER.map((slot) => ({
      slot,
      count: wardrobe.filter((w) => w.slot === slot).length,
    }));

    // Calculate which single slot addition yields the largest combinatorial outfit boost
    const currentCombos = slotCounts.reduce((acc, s) => acc * Math.max(1, s.count), 1);
    let bestSlotToAdd: { slot: WardrobeSlot; gain: number } = { slot: '上衣', gain: 0 };
    slotCounts.forEach((s) => {
      const nextCombos = slotCounts.reduce(
        (acc, x) => acc * Math.max(1, x.slot === s.slot ? x.count + 1 : x.count),
        1
      );
      const gain = nextCombos - currentCombos;
      if (gain > bestSlotToAdd.gain) {
        bestSlotToAdd = { slot: s.slot, gain };
      }
    });

    return {
      total,
      utilization,
      totalWears,
      mvpItem,
      sleepingItems,
      slotCounts,
      currentCombos,
      bestSlotToAdd,
      byWearDesc,
    };
  }, [wardrobe]);

  return (
    <div className="flex flex-col gap-4">
      {/* Top 4 KPI Strip */}
      <section aria-label="衣櫃活用數據" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-[22px] bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-[11px] text-light-on-surface-variant">衣櫃活用率</span>
          <span className="font-display text-[26px] font-bold text-light-primary tabular-nums leading-tight">
            {stats.utilization}%
          </span>
          <span className="font-body text-[11px] text-light-on-surface-variant tabular-nums">
            共 {stats.total} 件星裝
          </span>
        </div>

        <div className="rounded-[22px] bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-[11px] text-light-on-surface-variant">累計實穿次數</span>
          <span className="font-display text-[26px] font-bold text-light-on-surface tabular-nums leading-tight">
            {stats.totalWears}
          </span>
          <span className="font-body text-[11px] text-light-on-surface-variant">
            每次紀錄皆自動統計
          </span>
        </div>

        <div className="rounded-[22px] bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-[11px] text-light-on-surface-variant">目前可配組合</span>
          <span className="font-display text-[26px] font-bold text-light-tertiary tabular-nums leading-tight">
            {stats.currentCombos}
          </span>
          <span className="font-body text-[11px] text-light-on-surface-variant">
            種全套星光變化
          </span>
        </div>

        <div className="rounded-[22px] bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex flex-col gap-1">
          <span className="font-mono text-[11px] text-light-on-surface-variant">沉睡待喚醒</span>
          <span className="font-display text-[26px] font-bold text-light-secondary tabular-nums leading-tight">
            {stats.sleepingItems.length}
          </span>
          <span className="font-body text-[11px] text-light-on-surface-variant">
            件少於 2 次登場
          </span>
        </div>
      </section>

      {/* Slot Balance & Smart Wardrobe Prescription */}
      <section
        aria-label="衣櫃結構健檢"
        className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-[16px] font-bold text-light-on-surface">
            衣櫃部位平衡健檢
          </h2>
          {stats.mvpItem && (
            <span className="font-mono text-[11px] text-light-primary tabular-nums">
              本命冠軍：{stats.mvpItem.shortName}（{stats.mvpItem.wearCount ?? 0} 次）
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stats.slotCounts.map(({ slot, count }) => {
            const pct = stats.total > 0 ? Math.min(100, Math.round((count / stats.total) * 100)) : 0;
            const isRecommended = slot === stats.bestSlotToAdd.slot;
            return (
              <div
                key={slot}
                className={`rounded-[16px] p-3 border flex flex-col gap-1.5 ${
                  isRecommended
                    ? 'bg-light-secondary-container/45 border-light-secondary/50'
                    : 'bg-light-surface-container-low/50 border-light-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    {slot}
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-light-on-surface tabular-nums">
                    {count} 件
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container-lowest overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isRecommended ? 'bg-light-secondary' : 'bg-light-primary'
                    }`}
                    style={{ width: `${Math.max(12, pct)}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-light-on-surface-variant tabular-nums">
                  佔比 {pct}% {isRecommended ? '· 建議補貨' : ''}
                </span>
              </div>
            );
          })}
        </div>

        <div className="rounded-[16px] bg-light-surface-container px-3.5 py-2.5 flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0" aria-hidden="true">
            insights
          </span>
          <p className="font-body text-[12px] text-light-on-surface leading-relaxed">
            衣櫃健檢建議：目前若再添購 1 件「<strong>{stats.bestSlotToAdd.slot}</strong>」，立刻能多解鎖{' '}
            <strong className="font-mono tabular-nums text-light-primary">
              +{stats.bestSlotToAdd.gain}
            </strong>{' '}
            種全新穿搭組合！
          </p>
        </div>
      </section>

      {/* Sleeping Items Wake-Up Section */}
      {stats.sleepingItems.length > 0 && (
        <section aria-label="喚醒沉睡星裝" className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-headline text-[16px] font-bold text-light-on-surface">
              沉睡單品喚醒清單
            </h2>
            <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
              {stats.sleepingItems.length} 件等你翻牌
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stats.sleepingItems.map((item) => (
              <article
                key={item.id}
                className="rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant p-3 flex items-center gap-3"
              >
                <SafeImage
                  src={item.img}
                  alt={item.name}
                  fallbackLabel={item.shortName}
                  className="w-16 h-16 rounded-[14px] object-cover bg-light-surface-container shrink-0"
                />
                <div className="flex flex-col min-w-0 flex-1 gap-1">
                  <span className="font-headline text-[14px] font-bold text-light-on-surface truncate">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                    已登場 {item.wearCount ?? 0} 次 · 沉睡 {item.lastWornDaysAgo ?? 30} 天
                  </span>
                  <button
                    type="button"
                    onClick={() => onAwakenAndTryOn(item)}
                    className="self-start mt-0.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[11px] font-semibold pop-btn-yellow cursor-pointer whitespace-nowrap"
                  >
                    喚醒這件試穿
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Wear Frequency Leaderboard */}
      <section
        aria-label="單品穿搭率排行"
        className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3"
      >
        <h2 className="font-headline text-[16px] font-bold text-light-on-surface">
          單品出場率排行
        </h2>
        <div className="flex flex-col divide-y divide-light-outline-variant/60">
          {stats.byWearDesc.map((item, idx) => (
            <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant w-5 text-center tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <SafeImage
                  src={item.img}
                  alt={item.name}
                  fallbackLabel={item.shortName}
                  className="w-10 h-10 rounded-[10px] object-cover shrink-0 bg-light-surface-container"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-[13px] font-semibold text-light-on-surface truncate">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                    {item.slot} · 累計 {item.wearCount ?? 0} 次
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLogWear(item.id)}
                className="px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-primary-container hover:text-light-on-primary-container font-label text-[11px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                +1 記下今日實穿
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
