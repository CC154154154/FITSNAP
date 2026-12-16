export type GenderIdentity = '女性' | '男性' | '中性風格';
export type BodyShape = '梨形' | '沙漏形' | '矩形' | '蘋果形' | '倒三角';
export type FitPreference = '修身' | '標準' | '微寬鬆';
export type WardrobeSlot = '上衣' | '下身' | '飾品' | '鞋履';
export type WardrobeCategory = '全部戰袍' | '本命衣櫃' | '飾品盒' | '鞋包配件';
export type ActiveTab = 'tryon' | 'closet' | 'spots' | 'community';
export type DayOfWeek = '週一' | '週二' | '週三' | '週四' | '週五' | '週六' | '週日';

export interface BodyProfile {
  id: string;
  label: string;
  gender: GenderIdentity;
  height: number;
  weight: number;
  shape: BodyShape;
  fit: FitPreference;
}

export interface DateSpot {
  id: string;
  name: string;
  district: string;
  temp: number;
  meta: string;
  alert: string;
  vibe: string;
  dressCodeTip: string;
  recommendedTags: string[];
  bannerImg: string;
  isCustom?: boolean;
}

export interface WardrobeItem {
  id: string;
  slot: WardrobeSlot;
  category: Exclude<WardrobeCategory, '全部戰袍'>;
  name: string;
  shortName: string;
  brand: string;
  colorHex: string;
  warmth: number; // 1 = light/breezy, 2 = balanced, 3 = layered/warm
  tags: string[];
  img: string;
  cutoutOverlayImg?: string;
  modelLookImg?: string;
  isFavorite?: boolean;
  wearCount?: number;
  lastWornDaysAgo?: number;
}

export type EquippedLook = Record<WardrobeSlot, WardrobeItem>;

export interface DuoPartner {
  id: string;
  role: string;
  height: number;
  styleTag: string;
  img: string;
}

export interface SavedLook {
  id: string;
  code: string;
  spotId: string;
  spotName: string;
  matchScore: number;
  profileSummary: string;
  previewImg: string;
  items: EquippedLook;
  savedAt: string;
}

export interface CommunityLook {
  id: string;
  creator: string;
  handle: string;
  height: number;
  shape: BodyShape;
  spotName: string;
  vibe: string;
  likes: number;
  previewImg: string;
  itemIds: {
    上衣: string;
    下身: string;
    飾品: string;
    鞋履: string;
  };
  isCustom?: boolean;
}

export interface StylistRecommendation {
  id: string;
  title: string;
  matchScore: number;
  summary: string;
  bodyTip: string;
  topId: string;
  bottomId: string;
  accessoryId: string;
  shoeId: string;
}

export interface DressCodeTheme {
  id: string;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
  favoredTags: string[];
  partnerRoleBonus: string;
}

export interface ScheduledDayLook {
  code: string;
  spotName: string;
  previewImg: string;
  items: EquippedLook;
}

export type WeeklySchedule = Partial<Record<DayOfWeek, ScheduledDayLook>>;

export interface PackingExtraItem {
  id: string;
  label: string;
  packed: boolean;
}

export type FaceStickerType = 'none' | 'sparkles' | 'cloud' | 'crown' | 'blush';

export interface FaceConfig {
  photoDataUrl: string;
  enabled: boolean;
  x: number; // 0..100 horizontal %
  y: number; // 0..100 vertical %
  scale: number; // 10..48 width %
  rotate: number; // -25..25 deg
  brightness: number; // 75..125 %
  warmth: number; // 0..25 % sepia blend
  feather: number; // 20..85 % soft edge
  flipX: boolean;
  sticker: FaceStickerType;
}

export type PetPresetId = 'none' | 'shiba' | 'cat' | 'bunny' | 'poodle' | 'corgi' | 'custom';
export type PetSide = 'left' | 'right';
export type PetAccessoryId = 'none' | 'bow' | 'beret' | 'glasses' | 'cape';

export interface PetCompanionConfig {
  preset: PetPresetId;
  name: string;
  side: PetSide;
  scale: number; // 75..135 %
  accessory: PetAccessoryId;
  customPhotoDataUrl?: string | null;
}

export type SeasonColorType = 'spring' | 'summer' | 'autumn' | 'winter';

export interface GarmentOverlayTransform {
  enabled: boolean;
  x: number; // 0..100 %
  y: number; // 0..100 %
  scale: number; // 12..80 %
  rotate: number; // -25..25 deg
}

export type GarmentOverlayMap = Record<WardrobeSlot, GarmentOverlayTransform>;

export interface LiveWeatherInfo {
  city: string;
  temp: number;
  apparentTemp: number;
  rainChance: number;
  windSpeed: number;
  conditionLabel: string;
  outfitTip: string;
  updatedAt: string;
}



