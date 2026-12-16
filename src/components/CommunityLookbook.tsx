import React, { useMemo, useState } from 'react';
import { BODY_SHAPES } from '../data/fitsnapData';
import {
  BodyProfile,
  BodyShape,
  CommunityLook,
  DateSpot,
  EquippedLook,
  WardrobeItem,
} from '../types';
import { compressUploadedPhoto } from '../utils/garmentProcessor';
import { CuteHeartIcon, CuteStarSeaIcon } from './CuteIcons';
import { SafeImage } from './SafeImage';

interface CommunityLookbookProps {
  looks: CommunityLook[];
  spots: DateSpot[];
  profile: BodyProfile;
  activeSpot: DateSpot;
  equippedLook: EquippedLook;
  currentPreviewImg: string;
  wardrobe: WardrobeItem[];
  likedIds: string[];
  onToggleLike: (lookId: string) => void;
  onApplyCommunityLook: (look: CommunityLook) => void;
  onAddCommunityLook: (look: CommunityLook) => void;
  onDeleteCommunityLook: (lookId: string) => void;
}

export const CommunityLookbook: React.FC<CommunityLookbookProps> = ({
  looks,
  spots,
  profile,
  activeSpot,
  equippedLook,
  currentPreviewImg,
  wardrobe,
  likedIds,
  onToggleLike,
  onApplyCommunityLook,
  onAddCommunityLook,
  onDeleteCommunityLook,
}) => {
  const [shapeFilter, setShapeFilter] = useState<BodyShape | '全部'>('全部');
  const [showPublishModal, setShowPublishModal] = useState(false);

  const [creatorName, setCreatorName] = useState('STAR');
  const [vibeTitle, setVibeTitle] = useState('');
  const [postSpotName, setPostSpotName] = useState(activeSpot.name);
  const [postShape, setPostShape] = useState<BodyShape>(profile.shape);
  const [postHeight, setPostHeight] = useState(profile.height);
  const [postPhoto, setPostPhoto] = useState<string | null>(null);

  const filteredLooks = useMemo(() => {
    if (shapeFilter === '全部') return looks;
    return looks.filter((l) => l.shape === shapeFilter);
  }, [looks, shapeFilter]);

  const handleOpenPublish = () => {
    setPostSpotName(activeSpot.name);
    setPostShape(profile.shape);
    setPostHeight(profile.height);
    setVibeTitle('');
    setPostPhoto(null);
    setShowPublishModal(true);
  };

  const handlePostPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressUploadedPhoto(file, 720);
    setPostPhoto(compressed);
    e.target.value = '';
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vibeTitle.trim()) return;
    const cleanCreator = creatorName.trim() || 'STAR';
    const created: CommunityLook = {
      id: `custom-look-${Date.now()}`,
      creator: cleanCreator,
      handle: `@${cleanCreator.toLowerCase().replace(/\s+/g, '_')}`,
      height: postHeight,
      shape: postShape,
      spotName: postSpotName.trim() || activeSpot.name,
      vibe: vibeTitle.trim(),
      likes: 1,
      previewImg: postPhoto || currentPreviewImg,
      itemIds: {
        上衣: equippedLook.上衣.id,
        下身: equippedLook.下身.id,
        飾品: equippedLook.飾品.id,
        鞋履: equippedLook.鞋履.id,
      },
      isCustom: true,
    };

    onAddCommunityLook(created);
    setShowPublishModal(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-[26px] dreamy-card border border-light-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 rounded-full bg-light-surface-container-high flex items-center justify-center shrink-0">
            <CuteStarSeaIcon className="w-7 h-7" />
          </span>
          <div className="flex flex-col gap-0.5 min-w-0">
            <h1 className="font-headline text-[18px] font-bold text-light-on-surface">
              靈感星海 Lookbook
            </h1>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              依你的身形找靈感，也能發布自己的私藏穿搭給大家參考
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenPublish}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            add_circle
          </span>
          <span>分享星海穿搭</span>
        </button>
      </section>

      {/* Body Shape Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          type="button"
          onClick={() => setShapeFilter('全部')}
          className={`shrink-0 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold cursor-pointer ${
            shapeFilter === '全部'
              ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
              : 'bg-white/95 text-light-on-surface border border-light-outline-variant pop-btn-soft'
          }`}
        >
          全星系身形
        </button>
        {BODY_SHAPES.map((b) => (
          <button
            key={b.shape}
            type="button"
            onClick={() => setShapeFilter(b.shape)}
            className={`shrink-0 px-3 py-1.5 rounded-full font-label text-[12px] font-semibold cursor-pointer ${
              shapeFilter === b.shape
                ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary pop-btn-yellow'
                : 'bg-white/95 text-light-on-surface border border-light-outline-variant pop-btn-soft'
            }`}
          >
            {b.shape}
          </button>
        ))}
      </div>

      {/* Lookbook Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLooks.map((look) => {
          const isLiked = likedIds.includes(look.id);
          const topName =
            wardrobe.find((w) => w.id === look.itemIds.上衣)?.shortName || '推薦上衣';
          const bottomName =
            wardrobe.find((w) => w.id === look.itemIds.下身)?.shortName || '推薦下身';

          return (
            <article
              key={look.id}
              className="rounded-[26px] dreamy-card border border-light-outline-variant overflow-hidden flex flex-col"
            >
              <div className="relative h-72 bg-light-surface-container-low overflow-hidden">
                <SafeImage
                  src={look.previewImg}
                  alt={`${look.creator} 的 ${look.vibe} 穿搭`}
                  fallbackLabel={look.vibe}
                  className="w-full h-full object-cover object-top"
                />
                {look.isCustom && (
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] font-semibold shadow-xs">
                      我的分享
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteCommunityLook(look.id)}
                      aria-label={`刪除 ${look.vibe}`}
                      className="w-7 h-7 rounded-full bg-white/92 text-light-on-surface-variant hover:text-light-error flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        delete_outline
                      </span>
                    </button>
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/92 border border-light-outline-variant font-mono text-[11px] font-medium text-light-on-surface tabular-nums">
                  {look.height}cm · {look.shape}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleLike(look.id)}
                  aria-label="喜歡這套穿搭"
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 border border-light-outline-variant font-mono text-[11px] text-light-on-surface tabular-nums cursor-pointer shadow-xs"
                >
                  <CuteHeartIcon filled={isLiked} className="w-4 h-4" />
                  <span>{look.likes + (isLiked ? 1 : 0)}</span>
                </button>
              </div>

              <div className="p-3.5 flex flex-col gap-2 flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-light-on-surface-variant">
                    <span>{look.handle}</span>
                    <span className="truncate max-w-[60%]">{look.spotName}</span>
                  </div>
                  <h2 className="font-headline text-[15px] font-bold text-light-on-surface">
                    {look.vibe}
                  </h2>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    {topName} ＋ {bottomName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyCommunityLook(look)}
                  className="w-full py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold pop-btn-primary transition-all duration-150 cursor-pointer"
                >
                  借來星光試穿
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Publish Lookbook Post Modal */}
      {showPublishModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publish-look-title"
          className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPublishModal(false);
          }}
        >
          <form
            onSubmit={handlePublish}
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CuteStarSeaIcon className="w-6 h-6 shrink-0" />
                <h2 id="publish-look-title" className="font-headline text-[17px] font-bold text-light-on-surface">
                  發布我的星海穿搭
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                aria-label="關閉發布視窗"
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {/* Preview + Photo Picker */}
            <div className="flex items-center gap-3 rounded-[18px] bg-light-surface-container-low/80 border border-light-outline-variant p-2.5">
              <SafeImage
                src={postPhoto || currentPreviewImg}
                alt="穿搭預覽"
                fallbackLabel="OOTD"
                className="w-16 h-20 rounded-[12px] object-cover object-top shrink-0"
              />
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  目前搭配：{equippedLook.上衣.shortName} ＋ {equippedLook.下身.shortName}
                </span>
                <span className="font-body text-[11px] text-light-on-surface-variant">
                  預設帶入目前試穿造型，也可上傳實拍 OOTD 照
                </span>
                <label className="self-start mt-0.5 px-3 py-1 rounded-full bg-white border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface pop-btn-soft cursor-pointer">
                  <span>{postPhoto ? '更換實拍照' : '上傳實拍照（選填）'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePostPhotoUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="post-vibe" className="font-label text-[12px] font-semibold text-light-on-surface">
                穿搭主題標題
              </label>
              <input
                id="post-vibe"
                type="text"
                required
                value={vibeTitle}
                onChange={(e) => setVibeTitle(e.target.value)}
                placeholder="例如：微風河岸奶油針織層次"
                className="px-3.5 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label htmlFor="post-creator" className="font-label text-[12px] font-semibold text-light-on-surface">
                  你的星海暱稱
                </label>
                <input
                  id="post-creator"
                  type="text"
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  placeholder="例如：STAR"
                  className="px-3 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="post-spot" className="font-label text-[12px] font-semibold text-light-on-surface">
                  打卡地點
                </label>
                <input
                  id="post-spot"
                  type="text"
                  list="fitsnap-spot-list"
                  value={postSpotName}
                  onChange={(e) => setPostSpotName(e.target.value)}
                  placeholder="輸入或選擇地點"
                  className="px-3 py-2 rounded-[14px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                <datalist id="fitsnap-spot-list">
                  {spots.map((s) => (
                    <option key={s.id} value={s.name} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <label htmlFor="post-height" className="font-label font-semibold text-light-on-surface">
                    參考身高
                  </label>
                  <span className="font-mono text-light-primary tabular-nums">{postHeight}cm</span>
                </div>
                <input
                  id="post-height"
                  type="range"
                  min={145}
                  max={190}
                  value={postHeight}
                  onChange={(e) => setPostHeight(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="post-shape" className="font-label text-[11px] font-semibold text-light-on-surface">
                  身形分類
                </label>
                <select
                  id="post-shape"
                  value={postShape}
                  onChange={(e) => setPostShape(e.target.value as BodyShape)}
                  className="px-2.5 py-1.5 rounded-[12px] bg-white/90 border border-light-outline-variant text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {BODY_SHAPES.map((b) => (
                    <option key={b.shape} value={b.shape}>
                      {b.shape}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary cursor-pointer"
            >
              點亮星海靈感卡
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
