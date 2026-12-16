import React, { useEffect, useState } from 'react';
import { FaceConfig, FaceStickerType } from '../types';
import { CuteFaceStickerIcon, CuteSparkleStarIcon } from './CuteIcons';
import { ModelWithFace } from './ModelWithFace';

interface FaceStudioModalProps {
  isOpen: boolean;
  modelPreviewImg: string;
  faceConfig: FaceConfig | null;
  onSaveFace: (next: FaceConfig | null) => void;
  onClose: () => void;
}

const DEFAULT_FACE_SETTINGS: Omit<FaceConfig, 'photoDataUrl'> = {
  enabled: true,
  x: 50,
  y: 15.5,
  scale: 21,
  rotate: 0,
  brightness: 102,
  warmth: 4,
  feather: 62,
  flipX: false,
  sticker: 'sparkles',
};

const STICKER_OPTIONS: { id: FaceStickerType; label: string }[] = [
  { id: 'none', label: '純淨原貌' },
  { id: 'sparkles', label: '星光閃閃' },
  { id: 'cloud', label: '軟萌雲朵' },
  { id: 'crown', label: '星辰小冠' },
  { id: 'blush', label: '甜光腮紅' },
];

/** Downscale uploaded face image so it saves smoothly into localStorage */
async function compressFaceFile(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('read failed'));
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = dataUrl;
    });

    const maxDim = 480;
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * ratio));
    canvas.height = Math.max(1, Math.round(img.height * ratio));
    const ctx = canvas.getContext('2d');
    if (!ctx) return dataUrl;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.88);
  } catch {
    return dataUrl;
  }
}

export const FaceStudioModal: React.FC<FaceStudioModalProps> = ({
  isOpen,
  modelPreviewImg,
  faceConfig,
  onSaveFace,
  onClose,
}) => {
  const [draft, setDraft] = useState<FaceConfig | null>(faceConfig);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(faceConfig);
    }
  }, [isOpen, faceConfig]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressFaceFile(file);
      setDraft((prev) => ({
        ...(prev || DEFAULT_FACE_SETTINGS),
        photoDataUrl: compressed,
        enabled: true,
      }));
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const updateField = <K extends keyof FaceConfig>(key: K, value: FaceConfig[K]) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleResetPosition = () => {
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            x: DEFAULT_FACE_SETTINGS.x,
            y: DEFAULT_FACE_SETTINGS.y,
            scale: DEFAULT_FACE_SETTINGS.scale,
            rotate: DEFAULT_FACE_SETTINGS.rotate,
            brightness: DEFAULT_FACE_SETTINGS.brightness,
            warmth: DEFAULT_FACE_SETTINGS.warmth,
            feather: DEFAULT_FACE_SETTINGS.feather,
            flipX: false,
          }
        : prev
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="face-studio-title"
      className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-4 shadow-2xl">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto -mt-1 sm:hidden" />

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-light-primary-container flex items-center justify-center shrink-0">
              <CuteFaceStickerIcon className="w-6 h-6" />
            </span>
            <div className="min-w-0">
              <h2
                id="face-studio-title"
                className="font-headline text-[17px] font-bold text-light-on-surface leading-tight"
              >
                模特換上我的臉
              </h2>
              <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                免費即時貼合 · 換穿任何衣服都能看見自己的臉
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="關閉換臉工作室"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Main Split: Live Model Preview + Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Left: Interactive Drag Preview */}
          <div className="md:col-span-6 flex flex-col gap-2">
            <div className="relative w-full h-80 sm:h-96 rounded-[22px] overflow-hidden bg-light-surface-container-low border-2 border-white dreamy-stage-glow">
              <ModelWithFace
                src={modelPreviewImg}
                alt="模特換臉即時預覽"
                fallbackLabel="虛擬模特"
                faceConfig={draft}
                interactiveDrag={Boolean(draft?.enabled && draft?.photoDataUrl)}
                onDragPosition={(x, y) => {
                  setDraft((prev) => (prev ? { ...prev, x, y } : prev));
                }}
              />

              {draft?.photoDataUrl && draft.enabled ? (
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-light-surface-container-lowest/92 border border-light-outline-variant font-label text-[11px] font-semibold text-light-primary whitespace-nowrap shadow-xs pointer-events-none">
                  手指或滑鼠可直接拖曳對準臉部位置
                </div>
              ) : (
                <div className="absolute inset-0 bg-light-on-surface/20 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center gap-2">
                  <div className="rounded-[20px] bg-light-surface-container-lowest/95 border border-light-outline-variant px-4 py-3 flex flex-col items-center gap-1.5 shadow-md">
                    <CuteFaceStickerIcon className="w-9 h-9" />
                    <p className="font-headline text-[13px] font-bold text-light-on-surface">
                      還沒放上你的臉喔！
                    </p>
                    <p className="font-body text-[11px] text-light-on-surface-variant">
                      上傳正面自拍或自拍一張，馬上貼到模特身上
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Upload / Camera Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[12px] font-semibold pop-btn-primary cursor-pointer whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  photo_library
                </span>
                <span>{uploading ? '星光顯影中...' : draft?.photoDataUrl ? '重選自拍照' : '挑一張我的臉'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[12px] font-semibold pop-btn-yellow cursor-pointer whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  photo_camera
                </span>
                <span>現場自拍映入</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Right: Sliders & Cute Halo Stickers */}
          <div className="md:col-span-6 flex flex-col gap-3">
            {draft?.photoDataUrl ? (
              <>
                {/* Toggle & Quick Actions */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateField('enabled', !draft.enabled)}
                    className={`px-3 py-1.5 rounded-full font-label text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      draft.enabled
                        ? 'bg-light-primary-container text-light-on-primary-container border border-light-primary/40'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                    }`}
                  >
                    {draft.enabled ? '我的臉顯示中' : '目前暫時隱藏'}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateField('flipX', !draft.flipX)}
                    className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer whitespace-nowrap"
                  >
                    鏡像翻轉
                  </button>

                  <button
                    type="button"
                    onClick={handleResetPosition}
                    className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer whitespace-nowrap"
                  >
                    回正中央
                  </button>

                  <button
                    type="button"
                    onClick={() => setDraft(null)}
                    className="px-3 py-1.5 rounded-full bg-light-error-container/70 text-light-on-error-container font-label text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                  >
                    移除臉部
                  </button>
                </div>

                {/* Fine-tune Sliders */}
                <div className="rounded-[20px] bg-light-surface-container-lowest/90 border border-light-outline-variant p-3.5 flex flex-col gap-2.5">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <label htmlFor="face-scale" className="font-label font-semibold text-light-on-surface">
                        臉部比例大小
                      </label>
                      <span className="font-mono text-light-primary tabular-nums">{draft.scale}%</span>
                    </div>
                    <input
                      id="face-scale"
                      type="range"
                      min={12}
                      max={44}
                      step={0.5}
                      value={draft.scale}
                      onChange={(e) => updateField('scale', Number(e.target.value))}
                      className="w-full accent-light-primary cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-x" className="font-label font-semibold text-light-on-surface">
                          左右微調
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.x}%</span>
                      </div>
                      <input
                        id="face-x"
                        type="range"
                        min={15}
                        max={85}
                        step={0.5}
                        value={draft.x}
                        onChange={(e) => updateField('x', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-y" className="font-label font-semibold text-light-on-surface">
                          上下微調
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.y}%</span>
                      </div>
                      <input
                        id="face-y"
                        type="range"
                        min={6}
                        max={48}
                        step={0.5}
                        value={draft.y}
                        onChange={(e) => updateField('y', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-rotate" className="font-label font-semibold text-light-on-surface">
                          微傾角度
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.rotate}°</span>
                      </div>
                      <input
                        id="face-rotate"
                        type="range"
                        min={-25}
                        max={25}
                        value={draft.rotate}
                        onChange={(e) => updateField('rotate', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-feather" className="font-label font-semibold text-light-on-surface">
                          柔邊融合
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.feather}%</span>
                      </div>
                      <input
                        id="face-feather"
                        type="range"
                        min={25}
                        max={85}
                        value={draft.feather}
                        onChange={(e) => updateField('feather', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-bright" className="font-label font-semibold text-light-on-surface">
                          膚色亮度
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.brightness}%</span>
                      </div>
                      <input
                        id="face-bright"
                        type="range"
                        min={75}
                        max={125}
                        value={draft.brightness}
                        onChange={(e) => updateField('brightness', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="face-warmth" className="font-label font-semibold text-light-on-surface">
                          暖光色調
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{draft.warmth}%</span>
                      </div>
                      <input
                        id="face-warmth"
                        type="range"
                        min={0}
                        max={25}
                        value={draft.warmth}
                        onChange={(e) => updateField('warmth', Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Cute Headband / Sparkle Sticker Picker */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface flex items-center gap-1">
                    <CuteSparkleStarIcon className="w-4 h-4" />
                    <span>可愛夢幻小貼飾</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {STICKER_OPTIONS.map((opt) => {
                      const active = draft.sticker === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('sticker', opt.id)}
                          className={`px-3 py-1.5 rounded-full font-label text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                              : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant pop-btn-soft'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-[20px] bg-light-surface-container/75 border border-light-outline-variant p-4 flex flex-col gap-2">
                <p className="font-headline text-[14px] font-bold text-light-on-surface">
                  怎麼拍最自然？
                </p>
                <ul className="flex flex-col gap-1.5 font-body text-[12px] text-light-on-surface-variant leading-relaxed">
                  <li>1. 選擇光線均勻的正面半身照或大頭自拍。</li>
                  <li>2. 上傳後直接拖曳到模特頭部，微調「柔邊融合」就能自然銜接。</li>
                  <li>3. 完全免費且不上傳雲端，照片僅安全留在你的瀏覽器中。</li>
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onSaveFace(draft);
                onClose();
              }}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary cursor-pointer mt-auto"
            >
              {draft?.photoDataUrl ? '定格我的專屬星光臉' : '套用並返回試衣間'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
