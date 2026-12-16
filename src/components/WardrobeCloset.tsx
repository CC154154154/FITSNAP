import React, { useEffect, useMemo, useState } from 'react';
import { GENERATED_IMAGES, SLOT_ORDER } from '../data/fitsnapData';
import {
  EquippedLook,
  WardrobeCategory,
  WardrobeItem,
  WardrobeSlot,
} from '../types';
import { FlatLayBackdrop, processGarmentStudio } from '../utils/garmentProcessor';
import {
  CuteClosetCloudIcon,
  CuteHangerIcon,
  CuteHeartIcon,
  CuteSparkleStarIcon,
} from './CuteIcons';
import { SafeImage } from './SafeImage';
import { WardrobeHealthPanel } from './WardrobeHealthPanel';

interface WardrobeClosetProps {
  wardrobe: WardrobeItem[];
  equippedLook: EquippedLook;
  onEquipAndView: (item: WardrobeItem) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddItem: (item: WardrobeItem) => void;
  onLogWear: (itemId: string) => void;
}

const CATEGORIES: { id: WardrobeCategory; label: string }[] = [
  { id: '全部戰袍', label: '全部星裝' },
  { id: '本命衣櫃', label: '心動本命' },
  { id: '飾品盒', label: '星塵珠寶盒' },
  { id: '鞋包配件', label: '漫步鞋履' },
];

export const WardrobeCloset: React.FC<WardrobeClosetProps> = ({
  wardrobe,
  equippedLook,
  onEquipAndView,
  onToggleFavorite,
  onAddItem,
  onLogWear,
}) => {
  const [subView, setSubView] = useState<'items' | 'health'>('items');
  const [activeCategory, setActiveCategory] = useState<WardrobeCategory>('全部戰袍');
  const [activeSlot, setActiveSlot] = useState<WardrobeSlot | '全部'>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newName, setNewName] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newSlot, setNewSlot] = useState<WardrobeSlot>('上衣');
  const [newWarmth, setNewWarmth] = useState<number>(2);
  const [rawPhotoUrl, setRawPhotoUrl] = useState<string | null>(null);
  const [processedPhotoUrl, setProcessedPhotoUrl] = useState<string | null>(null);
  const [processedCutoutUrl, setProcessedCutoutUrl] = useState<string | null>(null);
  const [extractedColorHex, setExtractedColorHex] = useState<string>('#C23878');
  const [cutoutEnabled, setCutoutEnabled] = useState(true);
  const [flattenEnabled, setFlattenEnabled] = useState(true);
  const [cutoutTolerance, setCutoutTolerance] = useState(40);
  const [flatBackdrop, setFlatBackdrop] = useState<FlatLayBackdrop>('pink');
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  useEffect(() => {
    if (!rawPhotoUrl) {
      setProcessedPhotoUrl(null);
      setProcessedCutoutUrl(null);
      setExtractedColorHex('#C23878');
      return;
    }
    let cancelled = false;
    setIsProcessingPhoto(true);
    processGarmentStudio(rawPhotoUrl, {
      removeBg: cutoutEnabled,
      tolerance: cutoutTolerance,
      flatten: flattenEnabled,
      backdrop: flatBackdrop,
    })
      .then((result) => {
        if (!cancelled) {
          setProcessedPhotoUrl(result.cardImg);
          setProcessedCutoutUrl(result.transparentCutoutImg);
          setExtractedColorHex(result.dominantHex);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProcessedPhotoUrl(rawPhotoUrl);
          setProcessedCutoutUrl(null);
        }
      })
      .finally(() => {
        if (!cancelled) setIsProcessingPhoto(false);
      });
    return () => {
      cancelled = true;
    };
  }, [rawPhotoUrl, cutoutEnabled, cutoutTolerance, flattenEnabled, flatBackdrop]);

  const filteredItems = useMemo(() => {
    return wardrobe.filter((item) => {
      if (activeCategory !== '全部戰袍' && item.category !== activeCategory) return false;
      if (activeSlot !== '全部' && item.slot !== activeSlot) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [wardrobe, activeCategory, activeSlot, searchQuery]);

  const handleItemPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const category: Exclude<WardrobeCategory, '全部戰袍'> =
      newSlot === '飾品' ? '飾品盒' : newSlot === '鞋履' ? '鞋包配件' : '本命衣櫃';

    const finalImg = processedPhotoUrl || rawPhotoUrl;
    const defaultImg =
      finalImg ||
      (newSlot === '上衣'
        ? GENERATED_IMAGES.itemCreamKnit
        : newSlot === '下身'
        ? GENERATED_IMAGES.itemPleatedSkirt
        : GENERATED_IMAGES.lookDenimStreet);

    const created: WardrobeItem = {
      id: `custom-${Date.now()}`,
      slot: newSlot,
      category,
      name: newName.trim(),
      shortName: newName.trim().slice(0, 6),
      brand: newBrand.trim() || 'MY CLOSET',
      colorHex: extractedColorHex || '#C23878',
      warmth: newWarmth,
      tags: ['個人收藏', newSlot],
      img: defaultImg,
      cutoutOverlayImg:
        cutoutEnabled && processedCutoutUrl ? processedCutoutUrl : undefined,
      modelLookImg:
        newSlot === '上衣' || newSlot === '下身'
          ? GENERATED_IMAGES.lookCreamKnit
          : undefined,
      isFavorite: true,
      wearCount: 0,
      lastWornDaysAgo: 0,
    };

    onAddItem(created);
    setNewName('');
    setNewBrand('');
    setRawPhotoUrl(null);
    setProcessedPhotoUrl(null);
    setProcessedCutoutUrl(null);
    setExtractedColorHex('#C23878');
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Sub-view Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 rounded-full dreamy-card border border-light-outline-variant">
          <button
            type="button"
            onClick={() => setSubView('items')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              subView === 'items'
                ? 'bg-light-secondary-container text-light-on-secondary-container pop-btn-yellow'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <CuteHangerIcon className="w-4 h-4 shrink-0" />
            <span>雲朵單品庫</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView('health')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              subView === 'health'
                ? 'bg-light-secondary-container text-light-on-secondary-container pop-btn-yellow'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
            <span>衣櫃星光健檢</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary transition-all duration-150 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            add
          </span>
          <span>收藏新星裝</span>
        </button>
      </div>

      {subView === 'health' ? (
        <WardrobeHealthPanel
          wardrobe={wardrobe}
          onLogWear={onLogWear}
          onAwakenAndTryOn={onEquipAndView}
        />
      ) : (
        <>
          {/* Header Summary Card */}
          <section className="rounded-[26px] dreamy-card border border-light-outline-variant p-4 flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-light-tertiary-container/80 flex items-center justify-center shrink-0">
              <CuteClosetCloudIcon className="w-7 h-7" />
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h1 className="font-headline text-[18px] font-bold text-light-on-surface">
                雲朵衣帽間
              </h1>
              <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                共收納 {wardrobe.length} 件單品 · 點選任意單品立即換上試穿
              </p>
            </div>
          </section>

      {/* Search + Filters */}
      <section className="flex flex-col gap-2.5">
        <div className="relative">
          <span
            className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋單品名稱、品牌或風格關鍵字..."
            aria-label="搜尋衣櫃單品"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant pop-btn-soft'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveSlot('全部')}
            className={`shrink-0 px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
              activeSlot === '全部'
                ? 'bg-light-primary-container text-light-on-primary-container font-semibold'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            全系列魔法
          </button>
          {SLOT_ORDER.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setActiveSlot(slot)}
              className={`shrink-0 px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                activeSlot === slot
                  ? 'bg-light-primary-container text-light-on-primary-container font-semibold'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </section>

      {/* Closet Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-3xl text-light-primary" aria-hidden="true">
            checkroom
          </span>
          <p className="font-body text-[14px] text-light-on-surface">找不到符合條件的衣櫃單品</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('全部戰袍');
              setActiveSlot('全部');
              setSearchQuery('');
            }}
            className="mt-1 px-4 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-[12px] font-semibold cursor-pointer"
          >
            重啟星光篩選
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredItems.map((item) => {
            const isEquipped = equippedLook[item.slot].id === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-[24px] dreamy-card border p-2.5 flex flex-col gap-2 transition-all duration-150 ${
                  isEquipped ? 'border-light-primary ring-2 ring-light-primary/20' : 'border-light-outline-variant'
                }`}
              >
                <div className="relative rounded-[16px] overflow-hidden bg-light-surface-container-low aspect-square">
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    fallbackLabel={item.shortName}
                    className="w-full h-full object-cover"
                  />
                  {item.cutoutOverlayImg && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-light-primary/90 text-white font-mono text-[10px] font-semibold shadow-xs">
                      可疊穿
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    aria-label={item.isFavorite ? '取消收藏' : '加入本命收藏'}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/92 border border-light-outline-variant flex items-center justify-center cursor-pointer shadow-xs"
                  >
                    <CuteHeartIcon filled={Boolean(item.isFavorite)} className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-0.5 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-light-on-surface-variant">
                    <span>{item.slot}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.brand}</span>
                  </div>
                  <h2 className="font-headline text-[14px] font-bold text-light-on-surface leading-snug truncate">
                    {item.name}
                  </h2>
                  <span className="font-mono text-[10px] text-light-on-surface-variant tabular-nums">
                    已實穿 {item.wearCount ?? 0} 次
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onEquipAndView(item)}
                  className={`w-full py-2 rounded-full font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                    isEquipped
                      ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                      : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-primary-container hover:text-light-on-primary-container'
                  }`}
                >
                  {isEquipped ? '閃耀試穿中' : '輕輕換上身'}
                </button>
              </article>
            );
          })}
        </section>
      )}
        </>
      )}

      {/* Add Item Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-item-title"
          className="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <form
            onSubmit={handleCreateItem}
            className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CuteHangerIcon className="w-6 h-6 shrink-0" />
                <h2 id="add-item-title" className="font-headline text-[18px] font-bold text-light-on-surface">
                  收藏新星裝（去背平面化）
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="關閉新增單品視窗"
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-item-name" className="font-label text-[12px] font-semibold text-light-on-surface">
                單品名稱
              </label>
              <input
                id="new-item-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="例如：燕麥色亞麻襯衫"
                className="px-3.5 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-item-brand" className="font-label text-[12px] font-semibold text-light-on-surface">
                品牌 / 備註
              </label>
              <input
                id="new-item-brand"
                type="text"
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                placeholder="例如：ZARA / 古著選物"
                className="px-3.5 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">穿搭部位</span>
              <div className="grid grid-cols-4 gap-2">
                {SLOT_ORDER.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setNewSlot(slot)}
                    className={`py-2 rounded-full font-label text-[12px] font-semibold cursor-pointer ${
                      newSlot === slot
                        ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                        : 'bg-white/90 text-light-on-surface border border-light-outline-variant'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="new-item-warmth" className="font-label text-[12px] font-semibold text-light-on-surface">
                  保暖 / 層次厚薄度
                </label>
                <span className="font-mono text-[11px] text-light-primary">
                  {newWarmth === 1 ? '輕薄透氣' : newWarmth === 2 ? '四季適中' : '防風外搭'}
                </span>
              </div>
              <input
                id="new-item-warmth"
                type="range"
                min={1}
                max={3}
                value={newWarmth}
                onChange={(e) => setNewWarmth(Number(e.target.value))}
                className="w-full accent-light-primary cursor-pointer"
              />
            </div>

            {/* Garment Photo Upload + Automatic Cutout & Flat-Lay Studio */}
            <div className="rounded-[20px] bg-light-surface-container-low/80 border border-light-outline-variant p-3 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    服飾實拍照 → 自動去背平拍化
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                    {isProcessingPhoto
                      ? '正在去背與平面化處理...'
                      : rawPhotoUrl
                      ? '已轉為乾淨平面單品圖，可微調去背強度'
                      : '上傳衣服照片，自動去背景並居中成平面圖'}
                  </span>
                </div>
                <label className="px-3 py-1.5 rounded-full bg-white border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer shrink-0 whitespace-nowrap">
                  <span>{rawPhotoUrl ? '換一張照片' : '挑選服飾照'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleItemPhotoUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {rawPhotoUrl && (
                <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant/70">
                  {/* Before / After Flat-Lay Preview */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] text-light-on-surface-variant text-center">
                        原始實拍照
                      </span>
                      <div className="aspect-square rounded-[14px] overflow-hidden bg-white border border-light-outline-variant">
                        <img
                          src={rawPhotoUrl}
                          alt="原始服飾照片"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] text-light-primary font-semibold text-center">
                        去背平面單品圖
                      </span>
                      <div
                        className="aspect-square rounded-[14px] overflow-hidden border-2 border-light-primary/50 relative"
                        style={{
                          backgroundImage:
                            flatBackdrop === 'transparent'
                              ? 'repeating-conic-gradient(#F3E8F2 0% 25%, #FFFFFF 0% 50%)'
                              : undefined,
                          backgroundSize: flatBackdrop === 'transparent' ? '14px 14px' : undefined,
                        }}
                      >
                        {processedPhotoUrl && (
                          <img
                            src={processedPhotoUrl}
                            alt="去背平面化預覽"
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Cutout & Flatten Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCutoutEnabled((v) => !v)}
                        className={`px-2.5 py-1 rounded-full font-label text-[11px] font-semibold cursor-pointer ${
                          cutoutEnabled
                            ? 'bg-light-primary-container text-light-on-primary-container border border-light-primary/40'
                            : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                        }`}
                      >
                        {cutoutEnabled ? '智慧去背：開' : '智慧去背：關'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFlattenEnabled((v) => !v)}
                        className={`px-2.5 py-1 rounded-full font-label text-[11px] font-semibold cursor-pointer ${
                          flattenEnabled
                            ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                            : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                        }`}
                      >
                        {flattenEnabled ? '居中平面平拍：開' : '居中平面平拍：關'}
                      </button>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-light-outline-variant font-mono text-[10px] text-light-on-surface-variant">
                      <span
                        className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: extractedColorHex }}
                      />
                      <span>主色 {extractedColorHex}</span>
                    </span>
                  </div>
                  {cutoutEnabled && (
                    <p className="font-body text-[11px] text-light-primary">
                      已同步生成透明去背圖層，收入後點選「輕輕換上身」就能直接疊穿到模特身上！
                    </p>
                  )}

                  {cutoutEnabled && (
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="cutout-tol" className="font-label font-semibold text-light-on-surface">
                          去背靈敏度（背景較雜可調高）
                        </label>
                        <span className="font-mono text-light-primary tabular-nums">{cutoutTolerance}</span>
                      </div>
                      <input
                        id="cutout-tol"
                        type="range"
                        min={15}
                        max={80}
                        value={cutoutTolerance}
                        onChange={(e) => setCutoutTolerance(Number(e.target.value))}
                        className="w-full accent-light-primary cursor-pointer"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-1.5 flex-wrap">
                    <span className="font-label text-[11px] font-semibold text-light-on-surface">
                      平面底色
                    </span>
                    <div className="flex items-center gap-1">
                      {(
                        [
                          { id: 'pink', label: '星光柔粉' },
                          { id: 'white', label: '純淨白' },
                          { id: 'blue', label: '雲朵藍' },
                          { id: 'transparent', label: '透明PNG' },
                        ] as { id: FlatLayBackdrop; label: string }[]
                      ).map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => setFlatBackdrop(bg.id)}
                          className={`px-2.5 py-1 rounded-full font-label text-[10px] font-semibold cursor-pointer whitespace-nowrap ${
                            flatBackdrop === bg.id
                              ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary'
                              : 'bg-white text-light-on-surface-variant border border-light-outline-variant'
                          }`}
                        >
                          {bg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isProcessingPhoto}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary disabled:opacity-60 cursor-pointer"
            >
              收入雲朵衣櫃
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
