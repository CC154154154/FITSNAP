import React, { useState } from 'react';
import {
  BodyProfile,
  DateSpot,
  DressCodeTheme,
  DuoPartner,
  EquippedLook,
  FaceConfig,
} from '../types';
import { CuteSparkleStarIcon } from './CuteIcons';
import { ModelWithFace } from './ModelWithFace';
import { SafeImage } from './SafeImage';

interface DuoCardModalProps {
  isOpen: boolean;
  profile: BodyProfile;
  partner: DuoPartner;
  spot: DateSpot;
  theme: DressCodeTheme;
  harmonyScore: number;
  harmonyVerdict: string;
  myPreviewImg: string;
  faceConfig: FaceConfig | null;
  hasFullBodyOverride?: boolean;
  equippedLook: EquippedLook;
  onClose: () => void;
  onActionSuccess: (msg: string, icon?: string) => void;
}

export const DuoCardModal: React.FC<DuoCardModalProps> = ({
  isOpen,
  profile,
  partner,
  spot,
  theme,
  harmonyScore,
  harmonyVerdict,
  myPreviewImg,
  faceConfig,
  hasFullBodyOverride = false,
  equippedLook,
  onClose,
  onActionSuccess,
}) => {
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const heightDiff = partner.height - profile.height;
  const diffLabel = `${heightDiff >= 0 ? '+' : ''}${heightDiff} cm`;

  const handleCopyInvite = async () => {
    const inviteText = [
      `💞 FITSNAP 雙人 Dress Code 邀請卡`,
      `📍 約會地點：${spot.name}（${spot.temp}°C）`,
      `🎨 主題色系：${theme.name}（${theme.subtitle}）`,
      `✨ 雙人合拍度：${harmonyScore}%｜身高差 ${diffLabel}`,
      `👗 我的搭配：${equippedLook.上衣.name} ＋ ${equippedLook.下身.name}`,
      `🤝 ${partner.role}參考風格：${partner.styleTag}`,
      `💡 造型建議：${harmonyVerdict}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(inviteText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = inviteText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onActionSuccess('已複製雙人 Dress Code 邀請文案！', 'content_copy');
  };

  const handleDownloadPng = async () => {
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1120;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Pastel gradient background
      const grad = ctx.createLinearGradient(0, 0, 900, 1120);
      grad.addColorStop(0, '#FFF5FA');
      grad.addColorStop(0.5, '#EAF4FF');
      grad.addColorStop(1, '#FFF7D9');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 1120);

      // Outer card border
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#F3D5E8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(42, 42, 816, 1036, 40);
      ctx.fill();
      ctx.stroke();

      // Header
      ctx.fillStyle = '#3A2B45';
      ctx.font = 'bold 34px "Instrument Sans", "Noto Sans TC", sans-serif';
      ctx.fillText('FITSNAP · 雙人約會 DRESS CODE', 84, 116);

      // Harmony badge
      ctx.fillStyle = '#FFF0B3';
      ctx.beginPath();
      ctx.roundRect(654, 78, 162, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#4A3800';
      ctx.font = 'bold 24px "Red Hat Mono", monospace';
      ctx.fillText(`${harmonyScore}% 合拍`, 676, 110);

      // Spot & Theme info
      ctx.fillStyle = '#6B587A';
      ctx.font = '500 22px "Noto Sans TC", sans-serif';
      ctx.fillText(`地點：${spot.name}（${spot.temp}°C）  ·  主題：${theme.name}`, 84, 164);

      // Color Swatches
      theme.swatches.forEach((hex, i) => {
        ctx.fillStyle = hex;
        ctx.strokeStyle = '#EBC6DF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(106 + i * 54, 214, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#3A2B45';
      ctx.font = '600 20px "Noto Sans TC", sans-serif';
      ctx.fillText(`${theme.name}｜${theme.subtitle}`, 276, 222);

      // Load images safely (fallback to styled card if cross-origin prevents canvas export)
      const drawPortraitBox = async (
        src: string,
        x: number,
        y: number,
        w: number,
        h: number,
        caption: string,
        subCaption: string
      ) => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 28);
        ctx.clip();
        ctx.fillStyle = '#FFEBF5';
        ctx.fillRect(x, y, w, h);

        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const el = new Image();
            el.crossOrigin = 'anonymous';
            el.onload = () => resolve(el);
            el.onerror = reject;
            el.src = src;
          });
          const scale = Math.max(w / img.width, h / img.height);
          const drawW = img.width * scale;
          const drawH = img.height * scale;
          const dx = x + (w - drawW) / 2;
          ctx.drawImage(img, dx, y, drawW, drawH);
        } catch {
          // Graceful typographic fallback inside portrait slot
          ctx.fillStyle = '#C23878';
          ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
          ctx.fillText(caption, x + 28, y + h / 2);
        }

        // Composite user's custom face onto "your" portrait if enabled
        if (
          caption.startsWith('你') &&
          faceConfig?.enabled &&
          faceConfig.photoDataUrl &&
          !hasFullBodyOverride
        ) {
          try {
            const faceImg = await new Promise<HTMLImageElement>((resolve, reject) => {
              const el = new Image();
              el.onload = () => resolve(el);
              el.onerror = reject;
              el.src = faceConfig.photoDataUrl;
            });
            const fx = x + (faceConfig.x / 100) * w;
            const fy = y + (faceConfig.y / 100) * h;
            const fw = (faceConfig.scale / 100) * w;
            const fh = fw * 1.14;
            ctx.save();
            ctx.translate(fx, fy);
            ctx.rotate((faceConfig.rotate * Math.PI) / 180);
            if (faceConfig.flipX) ctx.scale(-1, 1);
            ctx.beginPath();
            ctx.ellipse(0, 0, fw * 0.46, fh * 0.5, 0, 0, Math.PI * 2);
            ctx.clip();
            const fScale = Math.max(fw / faceImg.width, fh / faceImg.height);
            const fDrawW = faceImg.width * fScale;
            const fDrawH = faceImg.height * fScale;
            ctx.filter = `brightness(${faceConfig.brightness}%) sepia(${faceConfig.warmth}%)`;
            ctx.drawImage(faceImg, -fDrawW / 2, -fDrawH / 2, fDrawW, fDrawH);
            ctx.restore();
          } catch {
            // Keep base portrait if face drawing fails
          }
        }

        // Bottom pill inside portrait
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.beginPath();
        ctx.roundRect(x + 18, y + h - 74, w - 36, 54, 20);
        ctx.fill();
        ctx.fillStyle = '#3A2B45';
        ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
        ctx.fillText(caption, x + 34, y + h - 46);
        ctx.fillStyle = '#6B587A';
        ctx.font = '500 16px "Noto Sans TC", sans-serif';
        ctx.fillText(subCaption, x + 34, y + h - 25);
        ctx.restore();
      };

      await drawPortraitBox(
        myPreviewImg,
        84,
        264,
        352,
        496,
        `你 · ${profile.height}cm`,
        `${equippedLook.上衣.shortName} ＋ ${equippedLook.下身.shortName}`
      );
      await drawPortraitBox(
        partner.img,
        464,
        264,
        352,
        496,
        `${partner.role} · ${partner.height}cm`,
        partner.styleTag
      );

      // Height diff pill in center
      ctx.fillStyle = '#C23878';
      ctx.beginPath();
      ctx.roundRect(354, 782, 192, 44, 22);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px "Red Hat Mono", monospace';
      ctx.fillText(`身高差 ${diffLabel}`, 382, 811);

      // Outfit Details Box
      ctx.fillStyle = '#FFEBF5';
      ctx.beginPath();
      ctx.roundRect(84, 848, 732, 178, 26);
      ctx.fill();

      ctx.fillStyle = '#591336';
      ctx.font = 'bold 22px "Noto Sans TC", sans-serif';
      ctx.fillText('造型合拍點評', 112, 892);

      ctx.fillStyle = '#3A2B45';
      ctx.font = '500 20px "Noto Sans TC", sans-serif';
      ctx.fillText(harmonyVerdict, 112, 932);
      ctx.fillStyle = '#6B587A';
      ctx.font = '500 18px "Noto Sans TC", sans-serif';
      ctx.fillText(
        `單品清單：${equippedLook.上衣.shortName} · ${equippedLook.下身.shortName} · ${equippedLook.飾品.shortName} · ${equippedLook.鞋履.shortName}`,
        112,
        972
      );
      ctx.fillText(`氣溫提醒：${spot.alert}`, 112, 1004);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `fitsnap-duo-${theme.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onActionSuccess('已匯出雙人約會卡 PNG！', 'download');
    } catch {
      onActionSuccess('匯出圖片時受瀏覽器限制，請改用複製邀請文案', 'info');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="duo-card-title"
      className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CuteSparkleStarIcon className="w-5 h-5 shrink-0" />
            <h2 id="duo-card-title" className="font-headline text-[17px] font-bold text-light-on-surface">
              雙人 Dress Code 約會卡
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px] font-semibold tabular-nums">
              {harmonyScore}% 合拍
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉雙人約會卡"
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Live Poster Preview */}
        <div className="rounded-[24px] bg-gradient-to-br from-light-surface via-light-surface-container-low to-light-surface-container-highest border border-light-outline-variant p-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-headline text-[14px] font-bold text-light-on-surface">
                {spot.name} · {theme.name}
              </p>
              <p className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                {spot.temp}°C · 身高差 {diffLabel}
              </p>
            </div>
            <div className="flex items-center -space-x-1.5">
              {theme.swatches.map((hex) => (
                <span
                  key={hex}
                  className="w-5 h-5 rounded-full border-2 border-white shadow-xs"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="relative h-44 rounded-[16px] overflow-hidden bg-light-surface-container">
              <ModelWithFace
                src={myPreviewImg}
                alt="你的穿搭"
                fallbackLabel="你的穿搭"
                faceConfig={faceConfig}
                hasFullBodyOverride={hasFullBodyOverride}
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-light-surface-container-lowest/90 font-mono text-[10px] text-light-on-surface tabular-nums">
                你 · {profile.height}cm
              </span>
            </div>
            <div className="relative h-44 rounded-[16px] overflow-hidden bg-light-surface-container">
              <SafeImage
                src={partner.img}
                alt={`${partner.role} 穿搭`}
                fallbackLabel={partner.role}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-light-secondary-container/95 font-mono text-[10px] text-light-on-secondary-container tabular-nums">
                {partner.role} · {partner.height}cm
              </span>
            </div>
          </div>

          <p className="rounded-[14px] bg-light-surface-container-lowest/85 px-3 py-2 font-body text-[12px] text-light-on-surface leading-snug">
            {harmonyVerdict}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={exporting}
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary disabled:opacity-60 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>{exporting ? '星光顯影中...' : '珍藏星光雙人卡'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-[13px] font-semibold pop-btn-yellow cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              content_copy
            </span>
            <span>寄出浪漫邀請</span>
          </button>
        </div>
      </div>
    </div>
  );
};
