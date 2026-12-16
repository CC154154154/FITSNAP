import React, { useEffect, useMemo, useState } from 'react';
import { DEFAULT_GARMENT_OVERLAYS, SLOT_ORDER } from '../data/fitsnapData';
import {
  EquippedLook,
  FaceConfig,
  GarmentOverlayMap,
  WardrobeItem,
  WardrobeSlot,
} from '../types';
import { CuteHangerIcon, CuteSparkleStarIcon } from './CuteIcons';
import { ModelWithFace } from './ModelWithFace';

interface GarmentOverlayModalProps {
  isOpen: boolean;
  modelPreviewImg: string;
  faceConfig: FaceConfig | null;
  equippedLook: EquippedLook;
  wardrobe: WardrobeItem[];
  overlays: GarmentOverlayMap;
  onSaveOverlays: (next: GarmentOverlayMap) => void;
  onEquipItem: (item: WardrobeItem) => void;
  onGoToClosetUpload: () => void;
  onClose: () => void;
}

export const GarmentOverlayModal: React.FC<GarmentOverlayModalProps> = ({
  isOpen,
  modelPreviewImg,
  faceConfig,
  equippedLook,
  wardrobe,
  overlays,
  onSaveOverlays,
  onEquipItem,
  onGoToClosetUpload,
  onClose,
}) => {
  const [draft, setDraft] = useState<GarmentOverlayMap>(overlays);

  const firstCutoutSlot = useMemo<WardrobeSlot>(() => {
    const found = SLOT_ORDER.find((slot) => Boolean(equippedLook[slot]?.cutoutOverlayImg));
    return found || '上衣';
  }, [equippedLook]);

  const [activeSlot, setActiveSlot] = useState<WardrobeSlot>(firstCutoutSlot);

  useEffect(() => {
    if (isOpen) {
      setDraft(overlays);
      setActiveSlot(firstCutoutSlot);
    }
  }, [isOpen, overlays, firstCutoutSlot]);

  if (!isOpen) return null;

  const customCutoutItems = wardrobe.filter((item) => Boolean(item.cutoutOverlayImg));
  const activeItem = equippedLook[activeSlot];
  const hasActiveCutout = Boolean(activeItem?.cutoutOverlayImg);
  const currentTransform = draft[activeSlot];

  const updateSlot = (patch: Partial<GarmentOverlayMap[WardrobeSlot]>) => {
    setDraft((prev) => ({
      ...prev,
      [activeSlot]: {
        ...prev[activeSlot],
        ...patch,
      },
    }));
  };

  const handleResetSlot = () => {
    setDraft((prev) => ({
      ...prev,
      [activeSlot]: { ...DEFAULT_GARMENT_OVERLAYS[activeSlot] },
    }));
  };

  const handleApply = () => {
    onSaveOverlays(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="overlay-studio-title"
      className="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-3.5 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <CuteHangerIcon className="w-6 h-6 shrink-0" />
            <div className="min-w-0">
              <h2
                id="overlay-studio-title"
                className="font-headline text-[18px] font-bold text-light-on-surface truncate"
              >
                去背星裝疊穿微調
              </h2>
              <p className="font-body text-[11px] text-light-on-surface-variant">
                直接拖曳你去背的衣服，讓它貼合在模特身上
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉疊穿微調視窗"
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Live Stage Preview */}
        <div className="relative mx-auto w-56 h-72 rounded-[22px] overflow-hidden bg-light-surface-container-low border border-light-outline-variant shadow-sm">
          <ModelWithFace
            src={modelPreviewImg}
            alt="去背服飾疊穿預覽"
            fallbackLabel="疊穿預覽"
            faceConfig={faceConfig}
            equippedLook={equippedLook}
            garmentOverlays={draft}
            activeOverlaySlot={hasActiveCutout && currentTransform.enabled ? activeSlot : null}
            onDragOverlay={(slot, x, y) => {
              setDraft((prev) => ({
                ...prev,
                [slot]: { ...prev[slot], x, y },
              }));
            }}
          />
          {hasActiveCutout && currentTransform.enabled && (
            <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/92 border border-light-outline-variant font-mono text-[10px] font-semibold text-light-primary whitespace-nowrap shadow-xs">
              手指拖曳調整「{activeSlot}」位置
            </span>
          )}
        </div>

        {/* Slot Selector Tabs */}
        <div className="grid grid-cols-4 gap-1.5">
          {SLOT_ORDER.map((slot) => {
            const selected = activeSlot === slot;
            const slotHasCutout = Boolean(equippedLook[slot]?.cutoutOverlayImg);
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setActiveSlot(slot)}
                className={`py-1.5 px-2 rounded-full font-label text-[12px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                  selected
                    ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                    : 'bg-white/90 text-light-on-surface border border-light-outline-variant'
                }`}
              >
                <span>{slot}</span>
                {slotHasCutout && (
                  <span
                    className="w-2 h-2 rounded-full bg-light-primary shrink-0"
                    title="此部位已穿著去背單品"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Controls for Active Slot */}
        {hasActiveCutout ? (
          <div className="rounded-[20px] bg-light-surface-container-low/80 border border-light-outline-variant p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={activeItem.cutoutOverlayImg}
                  alt={activeItem.name}
                  className="w-9 h-9 rounded-[10px] object-contain bg-white border border-light-outline-variant p-0.5 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-label text-[12px] font-bold text-light-on-surface truncate">
                    {activeItem.name}
                  </p>
                  <p className="font-mono text-[10px] text-light-on-surface-variant">
                    透明去背圖層已就緒
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => updateSlot({ enabled: !currentTransform.enabled })}
                className={`px-3 py-1 rounded-full font-label text-[11px] font-semibold cursor-pointer shrink-0 ${
                  currentTransform.enabled
                    ? 'bg-light-primary-container text-light-on-primary-container border border-light-primary/40'
                    : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                }`}
              >
                {currentTransform.enabled ? '顯示疊穿：開' : '顯示疊穿：關'}
              </button>
            </div>

            {currentTransform.enabled && (
              <>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <label htmlFor="overlay-scale" className="font-label font-semibold text-light-on-surface">
                      服飾大小比例
                    </label>
                    <span className="font-mono text-light-primary tabular-nums">
                      {currentTransform.scale}%
                    </span>
                  </div>
                  <input
                    id="overlay-scale"
                    type="range"
                    min={14}
                    max={82}
                    value={currentTransform.scale}
                    onChange={(e) => updateSlot({ scale: Number(e.target.value) })}
                    className="w-full accent-light-primary cursor-pointer"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <label htmlFor="overlay-rotate" className="font-label font-semibold text-light-on-surface">
                      角度微傾
                    </label>
                    <span className="font-mono text-light-primary tabular-nums">
                      {currentTransform.rotate}°
                    </span>
                  </div>
                  <input
                    id="overlay-rotate"
                    type="range"
                    min={-25}
                    max={25}
                    value={currentTransform.rotate}
                    onChange={(e) => updateSlot({ rotate: Number(e.target.value) })}
                    className="w-full accent-light-primary cursor-pointer"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetSlot}
                    className="px-3 py-1 rounded-full bg-white border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    重設「{activeSlot}」預設位置
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="rounded-[20px] bg-light-surface-container-low/80 border border-dashed border-light-primary/40 p-4 flex flex-col items-center text-center gap-2">
            <CuteSparkleStarIcon className="w-6 h-6" />
            <p className="font-label text-[13px] font-bold text-light-on-surface">
              「{activeSlot}」目前穿的是內建星裝
            </p>
            <p className="font-body text-[12px] text-light-on-surface-variant leading-relaxed">
              到「雲朵衣櫃 → 收藏新星裝」上傳你自己的衣服實拍照並開啟智慧去背，換上後就能在這裡直接疊穿到模特身上！
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToClosetUpload();
              }}
              className="mt-1 px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[12px] font-semibold pop-btn-yellow cursor-pointer"
            >
              前往雲朵衣櫃去背上傳
            </button>
          </div>
        )}

        {/* Quick Picker for Existing Custom Cutout Garments in Wardrobe */}
        {customCutoutItems.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              你已去背的自訂單品（輕點直接穿上）
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {customCutoutItems.map((item) => {
                const isWorn = equippedLook[item.slot].id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onEquipItem(item);
                      setActiveSlot(item.slot);
                      setDraft((prev) => ({
                        ...prev,
                        [item.slot]: { ...prev[item.slot], enabled: true },
                      }));
                    }}
                    className={`shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-full border cursor-pointer transition-all ${
                      isWorn
                        ? 'bg-light-primary-container/70 border-light-primary text-light-on-primary-container'
                        : 'bg-white border-light-outline-variant text-light-on-surface hover:border-light-primary/60'
                    }`}
                  >
                    <img
                      src={item.cutoutOverlayImg}
                      alt={item.shortName}
                      className="w-6 h-6 rounded-full object-contain bg-white border border-light-outline-variant"
                    />
                    <span className="font-label text-[11px] font-semibold whitespace-nowrap">
                      {item.slot}・{item.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleApply}
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary cursor-pointer"
        >
          套用星裝疊穿效果
        </button>
      </div>
    </div>
  );
};
