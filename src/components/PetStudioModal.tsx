import React, { useEffect, useState } from 'react';
import { PET_ACCESSORY_OPTIONS, PET_PRESETS } from '../data/fitsnapData';
import { PetCompanionConfig, PetPresetId, PetSide } from '../types';
import { processGarmentFlatLay } from '../utils/garmentProcessor';
import { CutePawIcon, CutePetArtwork, PetAccessoryLayer } from './CutePets';

interface PetStudioModalProps {
  isOpen: boolean;
  pet: PetCompanionConfig;
  onSavePet: (next: PetCompanionConfig) => void;
  onClose: () => void;
}

export const PetStudioModal: React.FC<PetStudioModalProps> = ({
  isOpen,
  pet,
  onSavePet,
  onClose,
}) => {
  const [draft, setDraft] = useState<PetCompanionConfig>(pet);
  const [rawCustomPhoto, setRawCustomPhoto] = useState<string | null>(null);
  const [removeBg, setRemoveBg] = useState(true);
  const [tolerance, setTolerance] = useState(42);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(pet);
      setRawCustomPhoto(null);
    }
  }, [isOpen, pet]);

  useEffect(() => {
    if (!rawCustomPhoto) return;
    let cancelled = false;
    setProcessing(true);
    processGarmentFlatLay(rawCustomPhoto, {
      removeBg,
      tolerance,
      flatten: removeBg,
      backdrop: 'transparent',
    })
      .then((processed) => {
        if (!cancelled) {
          setDraft((prev) => ({
            ...prev,
            preset: 'custom',
            customPhotoDataUrl: processed,
          }));
        }
      })
      .finally(() => {
        if (!cancelled) setProcessing(false);
      });
    return () => {
      cancelled = true;
    };
  }, [rawCustomPhoto, removeBg, tolerance]);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: PetPresetId) => {
    if (preset === 'none') {
      setDraft((prev) => ({ ...prev, preset: 'none' }));
      return;
    }
    if (preset === 'custom') {
      setDraft((prev) => ({ ...prev, preset: 'custom' }));
      return;
    }
    const found = PET_PRESETS.find((p) => p.id === preset);
    setDraft((prev) => ({
      ...prev,
      preset,
      name:
        !prev.name || PET_PRESETS.some((p) => p.defaultName === prev.name)
          ? found?.defaultName || prev.name
          : prev.name,
    }));
  };

  const handleUploadPet = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawCustomPhoto(reader.result);
        setDraft((prev) => ({
          ...prev,
          preset: 'custom',
          name: prev.name || '我的毛孩',
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-studio-title"
      className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-4 shadow-2xl">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1 sm:hidden" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-light-secondary-container flex items-center justify-center shrink-0">
              <CutePawIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 id="pet-studio-title" className="font-headline text-[17px] font-bold text-light-on-surface">
                帶萌寵一起同框
              </h2>
              <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                選一隻夢幻小毛孩，或上傳自家毛孩去背貼到試衣間
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉萌寵視窗"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Preset Pet Grid */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleSelectPreset('none')}
            className={`rounded-[20px] p-2.5 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              draft.preset === 'none'
                ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary pop-btn-yellow'
                : 'bg-white/90 text-light-on-surface-variant border-light-outline-variant'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              do_not_disturb_on
            </span>
            <span className="font-label text-[12px] font-semibold">暫不同框</span>
          </button>

          {PET_PRESETS.map((p) => {
            const active = draft.preset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p.id)}
                className={`rounded-[20px] p-2 border flex flex-col items-center gap-0.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary pop-btn-yellow'
                    : 'bg-white/90 text-light-on-surface border-light-outline-variant hover:border-light-primary/60'
                }`}
              >
                <CutePetArtwork preset={p.id} className="w-12 h-12" />
                <span className="font-label text-[12px] font-semibold">{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Upload Own Real Pet Photo */}
        <div className="rounded-[20px] bg-light-primary-container/35 border border-light-primary/25 p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {draft.customPhotoDataUrl ? (
                <img
                  src={draft.customPhotoDataUrl}
                  alt="我的毛孩預覽"
                  className="w-12 h-12 rounded-[14px] object-contain bg-white/80 border border-light-outline-variant p-0.5 shrink-0"
                />
              ) : (
                <span className="w-11 h-11 rounded-[14px] bg-white/90 border border-light-outline-variant flex items-center justify-center shrink-0">
                  <CutePawIcon className="w-6 h-6" />
                </span>
              )}
              <div className="min-w-0">
                <p className="font-label text-[12px] font-semibold text-light-on-surface">
                  上傳自家毛孩照（支援自動去背）
                </p>
                <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                  {processing
                    ? '正在去背變貼紙中...'
                    : draft.customPhotoDataUrl
                    ? '已套用你的真實毛孩！'
                    : '選一張單純背景的毛孩照片效果最讚'}
                </p>
              </div>
            </div>
            <label className="shrink-0 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold pop-btn-primary cursor-pointer whitespace-nowrap">
              <span>{draft.customPhotoDataUrl ? '換一張' : '挑毛孩照'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadPet}
                className="sr-only"
              />
            </label>
          </div>

          {rawCustomPhoto && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60">
              <button
                type="button"
                onClick={() => setRemoveBg((v) => !v)}
                className={`px-2.5 py-1 rounded-full font-label text-[11px] font-semibold cursor-pointer ${
                  removeBg
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                }`}
              >
                {removeBg ? '自動去背：開啟' : '自動去背：關閉'}
              </button>
              {removeBg && (
                <div className="flex items-center gap-2 flex-1 min-w-[140px]">
                  <span className="font-label text-[11px] text-light-on-surface-variant whitespace-nowrap">
                    去背強度
                  </span>
                  <input
                    type="range"
                    min={15}
                    max={80}
                    value={tolerance}
                    onChange={(e) => setTolerance(Number(e.target.value))}
                    className="w-full accent-light-primary cursor-pointer"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Name, Accessory, Side, Scale */}
        {draft.preset !== 'none' && (
          <div className="rounded-[20px] bg-white/90 border border-light-outline-variant p-3.5 flex flex-col gap-3">
            {/* Live Preview with Accessory */}
            <div className="flex items-center gap-3 rounded-[16px] bg-gradient-to-r from-light-surface via-light-surface-container-low to-light-surface-container-highest/80 border border-light-outline-variant p-2.5">
              <div className="w-16 h-16 relative shrink-0 flex items-center justify-center">
                {draft.preset === 'custom' && draft.customPhotoDataUrl ? (
                  <img
                    src={draft.customPhotoDataUrl}
                    alt="毛孩預覽"
                    className="w-full h-full object-contain rounded-[14px]"
                  />
                ) : (
                  draft.preset !== 'custom' && (
                    <CutePetArtwork preset={draft.preset} className="w-full h-full" />
                  )
                )}
                <PetAccessoryLayer accessory={draft.accessory} />
              </div>
              <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                <span className="font-label text-[11px] font-semibold text-light-on-surface">
                  幫毛孩戴上可愛小配件
                </span>
                <div className="flex flex-wrap gap-1">
                  {PET_ACCESSORY_OPTIONS.map((acc) => {
                    const selected = (draft.accessory || 'none') === acc.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setDraft((prev) => ({ ...prev, accessory: acc.id }))}
                        className={`px-2.5 py-1 rounded-full font-label text-[10px] font-semibold cursor-pointer whitespace-nowrap ${
                          selected
                            ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                            : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                        }`}
                      >
                        {acc.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="pet-name-input" className="font-label text-[11px] font-semibold text-light-on-surface">
                  毛孩暱稱
                </label>
                <input
                  id="pet-name-input"
                  type="text"
                  maxLength={10}
                  value={draft.name}
                  onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="例如：布丁、奶茶"
                  className="px-3 py-1.5 rounded-[12px] bg-light-surface-container-low/60 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-semibold text-light-on-surface">
                  同框位置
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['left', 'right'] as PetSide[]).map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, side }))}
                      className={`py-1.5 rounded-full font-label text-[11px] font-semibold cursor-pointer ${
                        draft.side === side
                          ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant'
                      }`}
                    >
                      {side === 'left' ? '左側陪伴' : '右側陪伴'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px]">
                <label htmlFor="pet-scale-range" className="font-label font-semibold text-light-on-surface">
                  毛孩大小比例
                </label>
                <span className="font-mono text-light-primary tabular-nums">{draft.scale}%</span>
              </div>
              <input
                id="pet-scale-range"
                type="range"
                min={75}
                max={135}
                value={draft.scale}
                onChange={(e) => setDraft((prev) => ({ ...prev, scale: Number(e.target.value) }))}
                className="w-full accent-light-primary cursor-pointer"
              />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            onSavePet(draft);
            onClose();
          }}
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary cursor-pointer"
        >
          {draft.preset === 'none' ? '收起萌寵并返回' : '帶萌寵出發試衣'}
        </button>
      </div>
    </div>
  );
};
