import React, { useState } from 'react';
import {
  BodyProfile,
  DateSpot,
  StylistRecommendation,
  WardrobeItem,
} from '../types';
import { SafeImage } from './SafeImage';

interface AiStylistSheetProps {
  isOpen: boolean;
  profile: BodyProfile;
  spot: DateSpot;
  wardrobe: WardrobeItem[];
  onClose: () => void;
  onApplyRecommendation: (rec: StylistRecommendation) => void;
}

const PRESET_OCCASIONS = [
  '週六下午看展＋晚上微醺餐酒館',
  '大稻埕河岸夕陽散步喝咖啡',
  '初次約會想顯瘦又有好感度',
  '閨蜜巷弄踩點拍照半日遊',
  '微涼陰天輕鬆不拘束穿搭',
];

export const AiStylistSheet: React.FC<AiStylistSheetProps> = ({
  isOpen,
  profile,
  spot,
  wardrobe,
  onClose,
  onApplyRecommendation,
}) => {
  const [occasion, setOccasion] = useState(PRESET_OCCASIONS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stylistNote, setStylistNote] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<StylistRecommendation[]>([]);

  if (!isOpen) return null;

  const handleGenerate = async (customText?: string) => {
    const query = (customText ?? occasion).trim();
    if (!query) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stylist/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: query,
          profile: {
            gender: profile.gender,
            height: profile.height,
            weight: profile.weight,
            shape: profile.shape,
            fit: profile.fit,
          },
          spot: {
            name: spot.name,
            temp: spot.temp,
            vibe: spot.vibe,
            alert: spot.alert,
          },
          wardrobe: wardrobe.map((w) => ({
            id: w.id,
            slot: w.slot,
            name: w.name,
            brand: w.brand,
            tags: w.tags,
            warmth: w.warmth,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || '造型師暫時無法連線，請稍後再試。');
      }

      setStylistNote(data.stylistNote || null);
      setRecommendations(Array.isArray(data.recommendations) ? data.recommendations : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '發生未知錯誤，請稍後重試。');
    } finally {
      setLoading(false);
    }
  };

  const findItem = (id: string) => wardrobe.find((w) => w.id === id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-stylist-title"
      className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4 shadow-xl max-h-[88vh] overflow-y-auto">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1 sm:hidden" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                auto_awesome
              </span>
            </div>
            <div>
              <h2 id="ai-stylist-title" className="font-headline text-[17px] font-bold text-light-on-surface">
                AI 智慧造型師
              </h2>
              <p className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                {profile.gender} · {profile.shape} · {profile.height}cm · {spot.name} {spot.temp}°C
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉智慧造型師"
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Occasion Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleGenerate();
          }}
          className="flex flex-col gap-2.5"
        >
          <label htmlFor="stylist-occasion-input" className="font-label text-[12px] font-semibold text-light-on-surface">
            告訴造型師你的約會行程或想呈現的感覺
          </label>
          <div className="flex gap-2">
            <input
              id="stylist-occasion-input"
              type="text"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              placeholder="例如：週日看展完去喝咖啡，想顯腿長又不要太正式"
              className="flex-1 px-3.5 py-2.5 rounded-full bg-light-surface-container-low/70 border border-light-outline-variant text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={loading || !occasion.trim()}
              className="px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? '星光運算中...' : '召喚 3 套星搭'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {PRESET_OCCASIONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setOccasion(preset);
                  handleGenerate(preset);
                }}
                disabled={loading}
                className="shrink-0 px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container font-body text-[11px] transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </form>

        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="rounded-[18px] bg-light-error-container text-light-on-error-container px-3.5 py-2.5 text-[12px] flex items-center justify-between gap-2"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => handleGenerate()}
              className="px-2.5 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-[11px] font-semibold shrink-0 cursor-pointer"
            >
              再次許願
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="flex flex-col gap-3 py-2">
            <div className="rounded-[20px] bg-light-surface-container-low p-4 animate-pulse flex flex-col gap-2">
              <div className="h-4 w-1/2 rounded-full bg-light-outline-variant/60" />
              <div className="h-3 w-4/5 rounded-full bg-light-outline-variant/40" />
              <div className="grid grid-cols-4 gap-2 mt-1">
                <div className="h-14 rounded-[12px] bg-light-outline-variant/40" />
                <div className="h-14 rounded-[12px] bg-light-outline-variant/40" />
                <div className="h-14 rounded-[12px] bg-light-outline-variant/40" />
                <div className="h-14 rounded-[12px] bg-light-outline-variant/40" />
              </div>
            </div>
            <p className="text-center font-body text-[12px] text-light-on-surface-variant">
              正在依你的「{profile.shape}・{profile.height}cm」挑出最顯比例的 3 套衣櫃組合...
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && recommendations.length > 0 && (
          <div className="flex flex-col gap-3">
            {stylistNote && (
              <div className="rounded-[16px] bg-light-secondary-container/70 text-light-on-secondary-container px-3.5 py-2 font-body text-[12px] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px] shrink-0" aria-hidden="true">
                  tips_and_updates
                </span>
                <span>{stylistNote}</span>
              </div>
            )}

            {recommendations.map((rec, index) => {
              const items = [
                { slot: '上衣', item: findItem(rec.topId) },
                { slot: '下身', item: findItem(rec.bottomId) },
                { slot: '飾品', item: findItem(rec.accessoryId) },
                { slot: '鞋履', item: findItem(rec.shoeId) },
              ];

              return (
                <article
                  key={rec.id}
                  className="rounded-[22px] bg-light-surface-container-low/65 border border-light-outline-variant p-3.5 flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-light-primary font-semibold">
                        提案 0{index + 1}
                      </span>
                      <h3 className="font-headline text-[15px] font-bold text-light-on-surface leading-snug">
                        {rec.title}
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-semibold tabular-nums shrink-0">
                      {rec.matchScore}% 適配
                    </span>
                  </div>

                  <p className="font-body text-[12px] text-light-on-surface leading-relaxed">
                    {rec.summary}
                  </p>

                  <div className="grid grid-cols-4 gap-2">
                    {items.map(({ slot, item }) => (
                      <div
                        key={slot}
                        className="rounded-[14px] bg-light-surface-container-lowest border border-light-outline-variant p-1 flex flex-col gap-1"
                      >
                        <SafeImage
                          src={item?.img || ''}
                          alt={item?.name || slot}
                          fallbackLabel={slot}
                          className="w-full h-12 rounded-[10px] object-cover bg-light-surface-container"
                        />
                        <span className="font-body text-[10px] text-light-on-surface truncate px-0.5">
                          {item?.shortName || slot}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="rounded-[14px] bg-light-surface-container px-3 py-1.5 font-body text-[11px] text-light-on-surface">
                    身形建議：{rec.bodyTip}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      onApplyRecommendation(rec);
                      onClose();
                    }}
                    className="w-full py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary cursor-pointer"
                  >
                    瞬移換上這套
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
