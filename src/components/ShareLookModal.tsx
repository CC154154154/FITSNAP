import React, { useState } from 'react';
import { SLOT_ORDER } from '../data/fitsnapData';
import {
  BodyProfile,
  DateSpot,
  EquippedLook,
  FaceConfig,
  GarmentOverlayMap,
  PetCompanionConfig,
} from '../types';
import { CuteSparkleStarIcon } from './CuteIcons';
import { PetStageOverlay } from './CutePets';
import { ModelWithFace } from './ModelWithFace';

interface ShareLookModalProps {
  isOpen: boolean;
  lookNumber: number;
  matchScore: number;
  previewImg: string;
  faceConfig: FaceConfig | null;
  pet: PetCompanionConfig;
  garmentOverlays: GarmentOverlayMap;
  hasFullBodyOverride?: boolean;
  profile: BodyProfile;
  spot: DateSpot;
  equippedLook: EquippedLook;
  onClose: () => void;
  onCopied: (msg?: string) => void;
}

export const ShareLookModal: React.FC<ShareLookModalProps> = ({
  isOpen,
  lookNumber,
  matchScore,
  previewImg,
  faceConfig,
  pet,
  garmentOverlays,
  hasFullBodyOverride = false,
  profile,
  spot,
  equippedLook,
  onClose,
  onCopied,
}) => {
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const lookCode = `OOTD #${String(lookNumber).padStart(2, '0')}`;
  const shareSummary = [
    `✨ FITSNAP ${lookCode}｜${spot.name}（${matchScore}% 很可以）`,
    `身形參考：${profile.gender} / ${profile.height}cm / ${profile.weight}kg / ${profile.shape}`,
    `上衣：${equippedLook.上衣.name}`,
    `下身：${equippedLook.下身.name}`,
    `飾品：${equippedLook.飾品.name}`,
    `鞋履：${equippedLook.鞋履.name}`,
    pet.preset !== 'none' ? `萌寵旅伴：${pet.name || '小毛孩'}` : null,
    `氣溫提醒：${spot.alert}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareSummary);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareSummary;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopied('已複製夢幻穿搭清單，可直接分享給朋友！');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleExportPolaroid = async () => {
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Dreamy pastel sky gradient
      const bg = ctx.createLinearGradient(0, 0, 900, 1200);
      bg.addColorStop(0, '#FFF5FA');
      bg.addColorStop(0.5, '#EAF4FF');
      bg.addColorStop(1, '#FFF7D9');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 900, 1200);

      // Soft decorative sparkles
      const drawStar = (cx: number, cy: number, r: number, color: string) => {
        ctx.save();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.quadraticCurveTo(cx + r * 0.2, cy - r * 0.2, cx + r, cy);
        ctx.quadraticCurveTo(cx + r * 0.2, cy + r * 0.2, cx, cy + r);
        ctx.quadraticCurveTo(cx - r * 0.2, cy + r * 0.2, cx - r, cy);
        ctx.quadraticCurveTo(cx - r * 0.2, cy - r * 0.2, cx, cy - r);
        ctx.fill();
        ctx.restore();
      };
      drawStar(105, 92, 22, '#FFF0B3');
      drawStar(805, 118, 24, '#FFD6EA');
      drawStar(780, 1120, 18, '#D8ECFF');

      // Polaroid white frame
      ctx.save();
      ctx.shadowColor = 'rgba(194, 56, 120, 0.16)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(70, 58, 760, 1084, 38);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#F3D5E8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(70, 58, 760, 1084, 38);
      ctx.stroke();

      // Top Header inside Polaroid
      ctx.fillStyle = '#3A2B45';
      ctx.font = 'bold 30px "Instrument Sans", "Noto Sans TC", sans-serif';
      ctx.fillText(`FITSNAP DREAM · ${lookCode}`, 114, 120);

      ctx.fillStyle = '#FFF0B3';
      ctx.beginPath();
      ctx.roundRect(622, 86, 166, 44, 22);
      ctx.fill();
      ctx.fillStyle = '#4A3800';
      ctx.font = 'bold 21px "Red Hat Mono", monospace';
      ctx.fillText(`${matchScore}% 很可以`, 644, 115);

      // Main Portrait Area
      const px = 114;
      const py = 152;
      const pw = 672;
      const ph = 656;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 28);
      ctx.clip();
      ctx.fillStyle = '#EAF4FF';
      ctx.fillRect(px, py, pw, ph);

      const loadImg = (src: string, anon = true) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          if (anon && !src.startsWith('data:')) el.crossOrigin = 'anonymous';
          el.onload = () => resolve(el);
          el.onerror = reject;
          el.src = src;
        });

      try {
        const baseImg = await loadImg(previewImg);
        const s = Math.max(pw / baseImg.width, ph / baseImg.height);
        const dw = baseImg.width * s;
        const dh = baseImg.height * s;
        ctx.drawImage(baseImg, px + (pw - dw) / 2, py, dw, dh);
      } catch {
        ctx.fillStyle = '#C23878';
        ctx.font = 'bold 32px "Noto Sans TC", sans-serif';
        ctx.fillText(spot.name, px + 40, py + ph / 2);
      }

      // Composite transparent garment overlays if any
      if (!hasFullBodyOverride) {
        for (const slot of SLOT_ORDER) {
          const item = equippedLook[slot];
          const ov = garmentOverlays[slot];
          if (item.cutoutOverlayImg && ov?.enabled) {
            try {
              const gImg = await loadImg(item.cutoutOverlayImg, false);
              const gx = px + (ov.x / 100) * pw;
              const gy = py + (ov.y / 100) * ph;
              const gw = (ov.scale / 100) * pw;
              const gh = gw * (gImg.height / Math.max(1, gImg.width));
              ctx.save();
              ctx.translate(gx, gy);
              ctx.rotate((ov.rotate * Math.PI) / 180);
              ctx.drawImage(gImg, -gw / 2, -gh / 2, gw, gh);
              ctx.restore();
            } catch {
              // ignore overlay draw error
            }
          }
        }
      }

      // Composite user's custom face if active
      if (faceConfig?.enabled && faceConfig.photoDataUrl && !hasFullBodyOverride) {
        try {
          const faceImg = await loadImg(faceConfig.photoDataUrl, false);
          const fx = px + (faceConfig.x / 100) * pw;
          const fy = py + (faceConfig.y / 100) * ph;
          const fw = (faceConfig.scale / 100) * pw;
          const fh = fw * 1.14;
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate((faceConfig.rotate * Math.PI) / 180);
          if (faceConfig.flipX) ctx.scale(-1, 1);
          ctx.beginPath();
          ctx.ellipse(0, 0, fw * 0.46, fh * 0.5, 0, 0, Math.PI * 2);
          ctx.clip();
          const fs = Math.max(fw / faceImg.width, fh / faceImg.height);
          ctx.filter = `brightness(${faceConfig.brightness}%) sepia(${faceConfig.warmth}%)`;
          ctx.drawImage(faceImg, -(faceImg.width * fs) / 2, -(faceImg.height * fs) / 2, faceImg.width * fs, faceImg.height * fs);
          ctx.restore();
        } catch {
          // ignore face draw error
        }
      }

      // Composite custom pet photo if active
      if (pet.preset === 'custom' && pet.customPhotoDataUrl) {
        try {
          const petImg = await loadImg(pet.customPhotoDataUrl, false);
          const petSize = Math.round(140 * (pet.scale / 100));
          const petX = pet.side === 'left' ? px + 24 : px + pw - petSize - 24;
          const petY = py + ph - petSize - 28;
          ctx.drawImage(petImg, petX, petY, petSize, petSize);
        } catch {
          // ignore
        }
      }

      // Bottom profile badge inside Polaroid photo
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.roundRect(px + 20, py + ph - 58, 390, 40, 20);
      ctx.fill();
      ctx.fillStyle = '#3A2B45';
      ctx.font = 'bold 18px "Red Hat Mono", "Noto Sans TC", sans-serif';
      ctx.fillText(
        `${profile.gender} · ${profile.height}cm · ${profile.shape}${pet.preset !== 'none' ? ` · 🐾${pet.name || '萌寵'}` : ''}`,
        px + 38,
        py + ph - 32
      );
      ctx.restore();

      // Polaroid Caption & Color Palette Swatches
      ctx.fillStyle = '#3A2B45';
      ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
      ctx.fillText(`${spot.name}（${spot.temp}°C）`, 114, 862);

      // 4 Outfit Color Swatches on right
      const swatches = [
        equippedLook.上衣.colorHex,
        equippedLook.下身.colorHex,
        equippedLook.飾品.colorHex,
        equippedLook.鞋履.colorHex,
      ];
      swatches.forEach((hex, idx) => {
        ctx.fillStyle = hex;
        ctx.strokeStyle = '#EBC6DF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(650 + idx * 38, 854, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Outfit Checklist Card
      ctx.fillStyle = '#FFF5FA';
      ctx.beginPath();
      ctx.roundRect(114, 892, 672, 208, 24);
      ctx.fill();
      ctx.strokeStyle = '#F3D5E8';
      ctx.lineWidth = 2;
      ctx.stroke();

      const lines = [
        `上衣｜${equippedLook.上衣.name}`,
        `下身｜${equippedLook.下身.name}`,
        `飾品｜${equippedLook.飾品.name}`,
        `鞋履｜${equippedLook.鞋履.name}`,
      ];
      ctx.fillStyle = '#3A2B45';
      ctx.font = '500 21px "Noto Sans TC", sans-serif';
      lines.forEach((line, i) => {
        ctx.fillText(line, 142, 938 + i * 38);
      });
      ctx.fillStyle = '#C23878';
      ctx.font = '600 17px "Noto Sans TC", sans-serif';
      ctx.fillText(spot.alert.slice(0, 38), 142, 1084);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `fitsnap-polaroid-${String(lookNumber).padStart(2, '0')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onCopied('已下載夢幻拍立得穿搭卡 PNG！');
    } catch {
      onCopied('瀏覽器限制跨域圖片匯出，請改用複製穿搭清單');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-look-title"
      className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CuteSparkleStarIcon className="w-5 h-5 shrink-0" />
            <h2 id="share-look-title" className="font-headline text-[18px] font-bold text-light-on-surface">
              夢幻拍立得星卡
            </h2>
            <span className="font-mono text-[12px] text-light-primary tabular-nums">{lookCode}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉分享視窗"
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Lookbook Polaroid Card Preview */}
        <div className="rounded-[24px] bg-white border border-light-outline-variant p-3 shadow-sm flex flex-col gap-3">
          <div className="flex gap-3">
            <div className="w-28 h-40 rounded-[16px] overflow-hidden bg-light-surface-container shrink-0 relative">
              <ModelWithFace
                src={previewImg}
                alt={`${lookCode} 預覽`}
                fallbackLabel={lookCode}
                faceConfig={faceConfig}
                equippedLook={equippedLook}
                garmentOverlays={garmentOverlays}
                hasFullBodyOverride={hasFullBodyOverride}
              />
              <PetStageOverlay pet={pet} compact />
            </div>
            <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className="font-headline text-[15px] font-bold text-light-on-surface truncate">
                    {spot.name}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-light-primary tabular-nums shrink-0">
                    {matchScore}%
                  </span>
                </div>
                <p className="font-mono text-[11px] text-light-on-surface-variant tabular-nums mt-0.5">
                  {profile.gender} · {profile.height}cm · {profile.shape}
                </p>
                <div className="flex items-center gap-1 mt-1.5">
                  {SLOT_ORDER.map((slot) => (
                    <span
                      key={slot}
                      className="w-4 h-4 rounded-full border border-light-outline-variant"
                      style={{ backgroundColor: equippedLook[slot].colorHex }}
                      title={`${slot}：${equippedLook[slot].shortName}`}
                    />
                  ))}
                </div>
              </div>

              <dl className="flex flex-col gap-1 text-[11px] font-body text-light-on-surface mt-2">
                <div className="flex items-center gap-1.5">
                  <dt className="font-mono text-light-on-surface-variant shrink-0">上衣</dt>
                  <dd className="truncate">{equippedLook.上衣.name}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="font-mono text-light-on-surface-variant shrink-0">下身</dt>
                  <dd className="truncate">{equippedLook.下身.name}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="font-mono text-light-on-surface-variant shrink-0">飾品</dt>
                  <dd className="truncate">{equippedLook.飾品.name}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="font-mono text-light-on-surface-variant shrink-0">鞋履</dt>
                  <dd className="truncate">{equippedLook.鞋履.name}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={exporting}
            onClick={handleExportPolaroid}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>{exporting ? '星光顯影中...' : '珍藏夢幻拍立得'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[13px] font-semibold pop-btn-yellow cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? '已收進夢境夾' : '捎去夢幻清單'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
