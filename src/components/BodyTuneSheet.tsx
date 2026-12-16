import React, { useEffect, useState } from 'react';
import { BODY_SHAPES, GENDER_OPTIONS } from '../data/fitsnapData';
import { BodyProfile, BodyShape, FitPreference, GenderIdentity } from '../types';
import { CuteFaceStickerIcon, CuteRulerStarIcon } from './CuteIcons';

interface BodyTuneSheetProps {
  isOpen: boolean;
  profile: BodyProfile;
  customModelPhoto: string | null;
  hasCustomFace: boolean;
  onChangeModelPhoto: (photoDataUrl: string | null) => void;
  onOpenFaceStudio: () => void;
  onClose: () => void;
  onApply: (updated: {
    gender: GenderIdentity;
    height: number;
    weight: number;
    shape: BodyShape;
    fit: FitPreference;
  }) => void;
}

const FIT_OPTIONS: { value: FitPreference; label: string }[] = [
  { value: '修身', label: '俐落修身' },
  { value: '標準', label: '黃金星耀' },
  { value: '微寬鬆', label: '雲朵慵懶' },
];

export const BodyTuneSheet: React.FC<BodyTuneSheetProps> = ({
  isOpen,
  profile,
  customModelPhoto,
  hasCustomFace,
  onChangeModelPhoto,
  onOpenFaceStudio,
  onClose,
  onApply,
}) => {
  const [gender, setGender] = useState<GenderIdentity>(profile.gender);
  const [height, setHeight] = useState(profile.height);
  const [weight, setWeight] = useState(profile.weight);
  const [shape, setShape] = useState<BodyShape>(profile.shape);
  const [fit, setFit] = useState<FitPreference>(profile.fit);

  useEffect(() => {
    if (isOpen) {
      setGender(profile.gender);
      setHeight(profile.height);
      setWeight(profile.weight);
      setShape(profile.shape);
      setFit(profile.fit);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const activeTip =
    BODY_SHAPES.find((b) => b.shape === shape)?.tip ||
    '依身形比例推薦高腰線與層次單品';

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeModelPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="body-tune-title"
      className="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-6 flex flex-col gap-4 shadow-xl">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-2 sm:hidden" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CuteRulerStarIcon className="w-6 h-6 shrink-0" />
            <h2 id="body-tune-title" className="font-headline text-[18px] font-bold text-light-on-surface">
              個人身形與身高設定
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉視窗"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Gender Identity Selector (女性 / 男性 / 第三性) */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[14px] font-semibold text-light-on-surface">
            性別與風格光譜
          </span>
          <div className="grid grid-cols-3 gap-2">
            {GENDER_OPTIONS.map((opt) => {
              const selected = gender === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGender(opt.value)}
                  className={`px-2 py-2 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant pop-btn-soft'
                  }`}
                >
                  {opt.value}
                </button>
              );
            })}
          </div>
        </div>

        {/* Height & Weight Sliders */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="height-range" className="font-label text-[12px] font-semibold text-light-on-surface">
                身高
              </label>
              <span className="font-mono text-[12px] font-medium text-light-primary tabular-nums">
                {height} cm
              </span>
            </div>
            <input
              id="height-range"
              type="range"
              min={145}
              max={190}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-light-primary cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="weight-range" className="font-label text-[12px] font-semibold text-light-on-surface">
                體重
              </label>
              <span className="font-mono text-[12px] font-medium text-light-primary tabular-nums">
                {weight} kg
              </span>
            </div>
            <input
              id="weight-range"
              type="range"
              min={40}
              max={95}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-light-primary cursor-pointer"
            />
          </div>
        </div>

        {/* Body Shape Selector */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[14px] font-semibold text-light-on-surface">
            身形分類
          </span>
          <div className="flex flex-wrap gap-2">
            {BODY_SHAPES.map((item) => {
              const selected = shape === item.shape;
              return (
                <button
                  key={item.shape}
                  type="button"
                  onClick={() => setShape(item.shape)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant pop-btn-soft'
                  }`}
                >
                  {item.shape}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body Fit / Proportion */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-[14px] font-semibold text-light-on-surface">
            肩腿比例偏好
          </span>
          <div className="grid grid-cols-3 gap-2">
            {FIT_OPTIONS.map((opt) => {
              const selected = fit === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFit(opt.value)}
                  className={`px-2 py-2 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant pop-btn-soft'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick shortcut to put user's own face onto the model */}
        <div className="flex items-center justify-between gap-2 rounded-[18px] bg-light-primary-container/45 px-3.5 py-2.5 border border-light-primary/25">
          <div className="flex items-center gap-2 min-w-0">
            <CuteFaceStickerIcon className="w-6 h-6 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                讓模特換上自己的臉
              </span>
              <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                {hasCustomFace ? '已啟用我的臉貼合 · 可隨時微調' : '保留換衣效果，只貼上你的臉'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFaceStudio();
            }}
            className="shrink-0 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold pop-btn-primary cursor-pointer whitespace-nowrap"
          >
            {hasCustomFace ? '微調我的臉' : '換上我的臉'}
          </button>
        </div>

        {/* Optional Personal Full-Body Photo Upload */}
        <div className="flex items-center justify-between gap-2 rounded-[18px] bg-light-surface-container-low px-3.5 py-2.5 border border-light-outline-variant">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              或上傳整張全身照
            </span>
            <span className="font-body text-[11px] text-light-on-surface-variant truncate">
              {customModelPhoto ? '已套用你上傳的全身照' : '替換整張試衣舞台背景'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-[11px] font-semibold pop-btn-soft cursor-pointer whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px] text-light-primary" aria-hidden="true">
                photo_camera
              </span>
              <span>{customModelPhoto ? '換張星光照' : '映入本尊照'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
            {customModelPhoto && (
              <button
                type="button"
                onClick={() => onChangeModelPhoto(null)}
                aria-label="恢復預設模特"
                className="w-8 h-8 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-error flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  restart_alt
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Live Body Styling Tip */}
        <p className="rounded-[18px] bg-light-surface-container px-3.5 py-2.5 font-body text-[12px] text-light-on-surface leading-relaxed">
          {activeTip}
        </p>

        <button
          type="button"
          onClick={() => {
            onApply({ gender, height, weight, shape, fit });
            onClose();
          }}
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary transition-all duration-150 cursor-pointer"
        >
          喚醒專屬比例
        </button>
      </div>
    </div>
  );
};
