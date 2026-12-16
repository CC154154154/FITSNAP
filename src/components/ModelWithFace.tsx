import React, { useRef } from 'react';
import {
  EquippedLook,
  FaceConfig,
  GarmentOverlayMap,
  WardrobeSlot,
} from '../types';
import { SafeImage } from './SafeImage';

interface ModelWithFaceProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  faceConfig: FaceConfig | null;
  equippedLook?: EquippedLook;
  garmentOverlays?: GarmentOverlayMap;
  hasFullBodyOverride?: boolean;
  transformClassName?: string;
  imageClassName?: string;
  interactiveDrag?: boolean;
  onDragPosition?: (x: number, y: number) => void;
  activeOverlaySlot?: WardrobeSlot | null;
  onDragOverlay?: (slot: WardrobeSlot, x: number, y: number) => void;
}

const OVERLAY_Z_ORDER: WardrobeSlot[] = ['鞋履', '下身', '上衣', '飾品'];

export const ModelWithFace: React.FC<ModelWithFaceProps> = ({
  src,
  alt,
  fallbackLabel,
  faceConfig,
  equippedLook,
  garmentOverlays,
  hasFullBodyOverride = false,
  transformClassName = '',
  imageClassName = 'w-full h-full object-cover object-top',
  interactiveDrag = false,
  onDragPosition,
  activeOverlaySlot = null,
  onDragOverlay,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const showFace = Boolean(
    faceConfig && faceConfig.enabled && faceConfig.photoDataUrl && !hasFullBodyOverride
  );

  const canDragOverlay = Boolean(
    activeOverlaySlot &&
      onDragOverlay &&
      equippedLook?.[activeOverlaySlot]?.cutoutOverlayImg &&
      garmentOverlays?.[activeOverlaySlot]?.enabled &&
      !hasFullBodyOverride
  );

  const canDrag = (interactiveDrag && showFace) || canDragOverlay;

  const updatePointerCoords = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    if (canDragOverlay && activeOverlaySlot && onDragOverlay) {
      const nextX = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
      const nextY = Math.max(8, Math.min(94, ((clientY - rect.top) / rect.height) * 100));
      onDragOverlay(
        activeOverlaySlot,
        Math.round(nextX * 10) / 10,
        Math.round(nextY * 10) / 10
      );
      return;
    }

    if (interactiveDrag && onDragPosition) {
      const nextX = Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100));
      const nextY = Math.max(6, Math.min(60, ((clientY - rect.top) / rect.height) * 100));
      onDragPosition(Math.round(nextX * 10) / 10, Math.round(nextY * 10) / 10);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canDrag) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePointerCoords(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canDrag || !draggingRef.current) return;
    updatePointerCoords(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Build radial oval feathered mask so the face melts softly onto the model's head
  const solidStop = faceConfig ? Math.max(22, 92 - faceConfig.feather * 0.72) : 52;
  const maskStyle = `radial-gradient(ellipse 46% 50% at 50% 50%, rgba(0,0,0,1) ${solidStop}%, rgba(0,0,0,0) 100%)`;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-full overflow-hidden transition-transform duration-200 ${transformClassName} ${
        canDrag ? 'cursor-grab active:cursor-grabbing touch-none select-none' : ''
      }`}
    >
      <SafeImage
        src={src}
        alt={alt}
        fallbackLabel={fallbackLabel}
        className={imageClassName}
      />

      {/* Live 2D Cutout Garment Overlays */}
      {!hasFullBodyOverride && equippedLook && garmentOverlays && (
        <>
          {OVERLAY_Z_ORDER.map((slot) => {
            const item = equippedLook[slot];
            const cfg = garmentOverlays[slot];
            if (!item?.cutoutOverlayImg || !cfg?.enabled) return null;
            const isActiveEditing = activeOverlaySlot === slot;
            return (
              <div
                key={`overlay-${slot}-${item.id}`}
                style={{
                  left: `${cfg.x}%`,
                  top: `${cfg.y}%`,
                  width: `${cfg.scale}%`,
                  transform: `translate(-50%, -50%) rotate(${cfg.rotate}deg)`,
                }}
                className="absolute pointer-events-none"
              >
                <img
                  src={item.cutoutOverlayImg}
                  alt={`${slot}去背疊穿：${item.name}`}
                  draggable={false}
                  className="w-full h-auto object-contain drop-shadow-[0_6px_10px_rgba(89,19,54,0.22)]"
                />
                {isActiveEditing && (
                  <div className="absolute -inset-1 rounded-[14px] border-2 border-dashed border-light-primary/85 shadow-[0_0_0_2px_rgba(255,255,255,0.75)]" />
                )}
              </div>
            );
          })}
        </>
      )}

      {showFace && faceConfig && (
        <div
          style={{
            left: `${faceConfig.x}%`,
            top: `${faceConfig.y}%`,
            width: `${faceConfig.scale}%`,
            aspectRatio: '1 / 1.14',
            transform: `translate(-50%, -50%) rotate(${faceConfig.rotate}deg)`,
          }}
          className="absolute pointer-events-none"
        >
          {/* Soft feathered user face cutout */}
          <div
            className="w-full h-full overflow-hidden relative"
            style={{
              WebkitMaskImage: maskStyle,
              maskImage: maskStyle,
            }}
          >
            <img
              src={faceConfig.photoDataUrl}
              alt="自訂模特臉部"
              draggable={false}
              className="w-full h-full object-cover object-center"
              style={{
                transform: faceConfig.flipX ? 'scaleX(-1)' : undefined,
                filter: `brightness(${faceConfig.brightness}%) sepia(${faceConfig.warmth}%) contrast(103%)`,
              }}
            />

            {/* Optional sweet blush tint inside mask */}
            {faceConfig.sticker === 'blush' && (
              <>
                <span className="absolute left-[18%] top-[56%] w-[22%] h-[14%] rounded-full bg-[#FF82BA]/45 blur-[4px]" />
                <span className="absolute right-[18%] top-[56%] w-[22%] h-[14%] rounded-full bg-[#FF82BA]/45 blur-[4px]" />
              </>
            )}
          </div>

          {/* Optional cute decorative stickers floating above/beside head */}
          {faceConfig.sticker === 'sparkles' && (
            <>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[34%] h-[34%] absolute -top-[14%] -right-[14%] animate-dreamy-twinkle"
              >
                <path
                  d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                  fill="#FFF0B3"
                  stroke="#9C7A00"
                  strokeWidth="1.2"
                />
              </svg>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[24%] h-[24%] absolute -top-[4%] -left-[16%] animate-dreamy-twinkle"
              >
                <path
                  d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                  fill="#FFD6EA"
                  stroke="#C23878"
                  strokeWidth="1.2"
                />
              </svg>
            </>
          )}

          {faceConfig.sticker === 'cloud' && (
            <svg
              viewBox="0 0 54 32"
              fill="none"
              className="w-[54%] absolute -top-[28%] left-1/2 -translate-x-1/2 drop-shadow-xs"
            >
              <path
                d="M12 27H42C47.5 27 51 23.4 51 18.8C51 14.6 47.8 11.4 43.6 10.8C42.1 5.6 37.3 2 31.6 2C25.2 2 20 6.5 19 12.6C14 13.4 10 17.5 10 22.4C10 25 10.8 27 12 27Z"
                fill="#FFFFFF"
                stroke="#C23878"
                strokeWidth="2"
              />
              <circle cx="27" cy="17" r="1.5" fill="#591336" />
              <circle cx="35" cy="17" r="1.5" fill="#591336" />
              <path d="M29.5 19.6C30.4 20.8 31.8 20.8 32.7 19.6" stroke="#C23878" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}

          {faceConfig.sticker === 'crown' && (
            <svg
              viewBox="0 0 48 30"
              fill="none"
              className="w-[52%] absolute -top-[30%] left-1/2 -translate-x-1/2 drop-shadow-xs"
            >
              <path
                d="M6 24L10 9L18.5 16.5L24 5L29.5 16.5L38 9L42 24H6Z"
                fill="#FFF0B3"
                stroke="#9C7A00"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="18.5" r="2.2" fill="#FF8EC7" />
              <circle cx="10" cy="8.5" r="2" fill="#D8ECFF" stroke="#2B5D9E" strokeWidth="1" />
              <circle cx="38" cy="8.5" r="2" fill="#D8ECFF" stroke="#2B5D9E" strokeWidth="1" />
            </svg>
          )}

          {/* Subtle dashed alignment ring only while adjusting inside FaceStudioModal */}
          {interactiveDrag && !canDragOverlay && (
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-light-primary/80 shadow-[0_0_0_2px_rgba(255,255,255,0.65)]" />
          )}
        </div>
      )}
    </div>
  );
};
