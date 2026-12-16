import {
  BodyProfile,
  BodyShape,
  CommunityLook,
  DateSpot,
  DayOfWeek,
  DuoPartner,
  EquippedLook,
  GenderIdentity,
  PetPresetId,
  WardrobeItem,
  WardrobeSlot,
} from '../types';

export const STITCH_IMAGES = {
  modelTryonLook1:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKHh5DCJYvP2Ko8f3eyjpAupeE1dk9yTjjtHzGHrd_5I-BtKc-Uzchv19HZ-NGgNPbvYYzByKkeKkpkyGRhhXYWTY-bGJj5c1bkbcaulhKy9RGITnCa1b8sN1UouH4_mDM687-yb0K8QnK8kwoMuX--umPdyYdkLyvRMtcYuNzgV6C7ZFJyfwXAWmF9eS7_GaOb9b4SK42FEWBkmUCDjte3E7hpO29NPLFrlrYYnO-YlK-Olq_SziKA-Zg',
  communityLookKai:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWJObrYlDxi7q_zFUx0pAgHFeuYTUbRn_1MceA9wBTJczC66FkMQ29zw0Ms5x6n2O6ytUWvb-6KCXZuPcMUvsrAK2w2SZBO9SRxmzD_2Xq-IIxsRnuIREhlSHjCy2fMljtA9WJ6SpO2gGgG2HVS6brjlUGXPgJbHR5uXEG68kLPEDR4WDjaytxqpP2GhWc1IzhiGBCWP58rlQoBxhCycZ5G4hJawRo2yUhCvbozWzabar_k-HlAqU-7VMY1g',
  communityLookMomo:
    'https://lh3.googleusercontent.com/aida/ALJJyrB8g9jsei_kGR1Vc9Z0QHYJYk1upy1Z4qrTIEihrqF3kB4e18Y2hLv-8og7BlQ03fwSDMTCie8BjdvEqr_92DQtf37470_Xw_KyRId_sf4NwXJnEHuqzAfhWFMSMea0AKvz2ffy56Wl3sKBmZx4dONFyL6J10l8530MuPu37iVMp6FTv0bFO18597-mArrhNYTbILAaYlnVc82vFBSPNWx1d6oY37gugL0M5d0qyPsHOk2jZpgNqDPAgX_57w',
  itemBlazerCharcoal:
    'https://lh3.googleusercontent.com/aida/ALJJyrAHmJYZRX2IByj-C-ue1HWeVLMijCMD8OP8SYQ72osBw5UilFub9mMdnhst5Br1M7pFj2fzNgmdaJP2FA9ibTFZ9D_kimdi6Eep1R0d9i13G7OeyMEK_veJyNn5uKsDOT4AwErz1PEOsIVOOdjVQinO4oRuAc3vCKf7IFL6kOf2EJ2kF2h0UCBk3sOGnveFGp6QIkOmE8wUEkHFRKzxtJtY3JzhJV5F-HLDgJTv1gkYLsAXaNNf48x876v6pj9m',
  itemParachutePants:
    'https://lh3.googleusercontent.com/aida/ALJJyrBl4KMxoFR55X9ltGh_lFiHkRde2EMZdYHcro16MlJBsdXVTUF2YEaG8Jl4juM8-gotfUPrwF9j62U4knNFTrushn1658mA4q_WCSARopIg0ph7u_xPJfj5qRydSY9g2R8PC6dBPY5aVKR9mpBalt5qapoP7fGakY_SS8XT_hqhAF6Yah6iCqugdQ9Em6XhsnlZjpZcIwnHOGUbVoHAxyC_BmPxPDv2G-pT-bCfXj5przXGnSLntJe2nJAknJys',
  itemSilverNecklace:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJgIuLC9Vp6YSowQIoJ8UAVXcg95fPq_bup-7bF1yXhzsWRT3BYc7yWOqho7bTP78y87rYXBYf95F_nVQRfgx86VOp-pIW3F22XcEw-RB-tRMlz6pzwDxDrlKaKA-lFxXmFYJcceB5-xOJLMxQtAt0cZ9j1y-BVe0z_xaclAwnldywNpUFV5yLCt902I1jw9Ae_eLzGZ4-i_3M9ifVTS-9zp5mbOYV1IZOEP0NmUaQQtLtLBtu_fdGalKzFaWV',
  itemChunkyLoafers:
    'https://lh3.googleusercontent.com/aida/ALJJyrBNtFz31OU50nDdpFsE5qziHU8dh8KZWMD4fuh77i3v9ii6JsoyLIcs4ZM7laIl6FlGokzgZusOUAiiYy-rJ_GyVMeAc_YvpqnCelMeP-1CosQir9P00g7Sl_Q2aryo9uXoEE58CzNyO3D3SuwVDAOZGdaaIh7Mzrar9cfwATS_nqcIvqd3CjhMmZ8X5NKVEb-bSJktE4a58XWwPuCipf0LXCtqdqDbytjAU05SxlPEPdU-n4N-UorID8K4fA',
};

export const GENERATED_IMAGES = {
  lookCreamKnit: '/src/assets/images/look_cream_knit_1796817352535.jpg',
  lookDenimStreet: '/src/assets/images/look_denim_street_1796817352969.jpg',
  itemCreamKnit: '/src/assets/images/item_cream_knit_1796817352208.jpg',
  itemPleatedSkirt: '/src/assets/images/item_pleated_skirt_1796817354036.jpg',
  spotDadaochengCafe: '/src/assets/images/spot_dadaocheng_cafe_1796817353498.jpg',
};

export const BODY_SHAPES: { shape: BodyShape; tip: string; icon: string }[] = [
  {
    shape: '梨形',
    tip: '梨形推薦：降落傘褲、A字下身修飾臀腿，短版上衣拉高腰線',
    icon: 'accessibility_new',
  },
  {
    shape: '沙漏形',
    tip: '沙漏形推薦：收腰針織或短版外搭，突顯自然腰臀曲線',
    icon: 'hourglass_empty',
  },
  {
    shape: '矩形',
    tip: '矩形推薦：廓形西外＋寬版丹寧，利用層次與腰帶營造比例',
    icon: 'crop_portrait',
  },
  {
    shape: '蘋果形',
    tip: '蘋果形推薦：V領針織背心＋垂墜直筒褲，延伸頸部與腿部線條',
    icon: 'change_history',
  },
  {
    shape: '倒三角',
    tip: '倒三角推薦：落肩寬鬆上衣搭降落傘褲，平衡上下身視覺份量',
    icon: 'filter_list',
  },
];

export const GENDER_OPTIONS: { value: GenderIdentity; desc: string }[] = [
  { value: '女性', desc: '柔美比例與多層次剪裁' },
  { value: '男性', desc: '俐落肩線與廓形層次' },
  { value: '中性風格', desc: '無性別自由輪廓與風格混搭' },
];

export const PET_PRESETS: {
  id: Exclude<PetPresetId, 'none' | 'custom'>;
  label: string;
  defaultName: string;
  tagline: string;
}[] = [
  { id: 'shiba', label: '奶油柴犬', defaultName: '布丁', tagline: '軟萌微笑柴柴' },
  { id: 'cat', label: '軟萌橘貓', defaultName: '奶茶', tagline: '星光呼嚕小貓' },
  { id: 'bunny', label: '雪白兔兔', defaultName: '麻糬', tagline: '雲朵長耳兔' },
  { id: 'poodle', label: '雲朵貴賓', defaultName: '棉花糖', tagline: '蓬鬆捲毛寶寶' },
  { id: 'corgi', label: '星光柯基', defaultName: '吐司', tagline: '短腿元氣旅伴' },
];

export const DAYS_OF_WEEK: DayOfWeek[] = ['週一', '週二', '週三', '週四', '週五', '週六', '週日'];

export const INITIAL_PROFILES: BodyProfile[] = [
  { id: 'p1', label: '女性・梨形・163cm', gender: '女性', height: 163, weight: 50, shape: '梨形', fit: '標準' },
  { id: 'p2', label: '男性・矩形・176cm', gender: '男性', height: 176, weight: 66, shape: '矩形', fit: '微寬鬆' },
  { id: 'p3', label: '中性風格・倒三角・170cm', gender: '中性風格', height: 170, weight: 57, shape: '倒三角', fit: '微寬鬆' },
  { id: 'p4', label: '女性・沙漏形・168cm', gender: '女性', height: 168, weight: 53, shape: '沙漏形', fit: '修身' },
  { id: 'p5', label: '男性・蘋果形・172cm', gender: '男性', height: 172, weight: 68, shape: '蘋果形', fit: '標準' },
];

export const DATE_SPOTS: DateSpot[] = [
  {
    id: 'dadaocheng',
    name: '大稻埕河岸咖啡',
    district: '大同區・夕陽河岸',
    temp: 24,
    meta: '24°C 微風・鬆弛感拉滿',
    alert: '體感 22°C・傍晚河岸降溫 5°C，外搭西外剛剛好',
    vibe: '微風鬆弛',
    dressCodeTip: '推薦層次感外搭與俐落寬褲，兼顧夕陽拍照比例與河風保暖。',
    recommendedTags: ['層次', '外搭', '鬆弛', '街頭'],
    bannerImg: GENERATED_IMAGES.spotDadaochengCafe,
  },
  {
    id: 'huashan',
    name: '華山看展・午後',
    district: '中正區・紅磚展區',
    temp: 22,
    meta: '22°C 室內・藝術廓形',
    alert: '室內冷氣 21°C・展間久站，厚底樂福好走又增高',
    vibe: '文藝溫柔',
    dressCodeTip: '展間冷氣偏涼且需要長時間走動，針織開襟或西外搭配樂福鞋最加分。',
    recommendedTags: ['溫柔', '學院', '好走', '修身'],
    bannerImg: STITCH_IMAGES.communityLookMomo,
  },
  {
    id: 'xinyi',
    name: '信義區頂樓餐酒館',
    district: '信義區・城市夜景',
    temp: 20,
    meta: '20°C 夜晚・俐落銀飾',
    alert: '夜間露台 19°C・微涼有風，外搭＋銀飾最出片',
    vibe: '都會微醺',
    dressCodeTip: '露台微涼適合深色廓形單品，鎖骨銀飾能在低光環境提亮臉部輪廓。',
    recommendedTags: ['都會', '銀飾', '外搭', '層次'],
    bannerImg: STITCH_IMAGES.communityLookKai,
  },
  {
    id: 'zhongshan',
    name: '中山巷弄古著散步',
    district: '中山區・赤峰街',
    temp: 25,
    meta: '25°C 晴朗・丹寧街頭',
    alert: '陽光微暖 25°C・短版丹寧外搭輕便又好拍',
    vibe: '日系街頭',
    dressCodeTip: '巷弄咖啡廳與選物店多，輕快短版丹寧搭寬版工作褲輕鬆不拘束。',
    recommendedTags: ['街頭', '丹寧', '輕便', '好走'],
    bannerImg: GENERATED_IMAGES.lookDenimStreet,
  },
];

export const INITIAL_WARDROBE: WardrobeItem[] = [
  {
    id: 'top-blazer',
    slot: '上衣',
    category: '本命衣櫃',
    name: '炭灰廓形西外',
    shortName: '炭灰西外',
    brand: 'FITSNAP STUDIO',
    colorHex: '#464956',
    warmth: 3,
    tags: ['層次', '外搭', '都會', '梨形友善'],
    img: STITCH_IMAGES.itemBlazerCharcoal,
    modelLookImg: STITCH_IMAGES.modelTryonLook1,
    isFavorite: true,
    wearCount: 9,
    lastWornDaysAgo: 2,
  },
  {
    id: 'top-cream-knit',
    slot: '上衣',
    category: '本命衣櫃',
    name: '奶油羅紋短版針織',
    shortName: '奶油針織',
    brand: 'MOMO ATELIER',
    colorHex: '#F3EAD8',
    warmth: 2,
    tags: ['溫柔', '修身', '學院', '拉高腰線'],
    img: GENERATED_IMAGES.itemCreamKnit,
    modelLookImg: GENERATED_IMAGES.lookCreamKnit,
    isFavorite: true,
    wearCount: 6,
    lastWornDaysAgo: 5,
  },
  {
    id: 'top-denim-jacket',
    slot: '上衣',
    category: '本命衣櫃',
    name: '水洗藍短版丹寧',
    shortName: '短版丹寧',
    brand: 'SEOUL ARCHIVE',
    colorHex: '#77A7D8',
    warmth: 2,
    tags: ['街頭', '丹寧', '鬆弛', '輕便'],
    img: GENERATED_IMAGES.lookDenimStreet,
    modelLookImg: GENERATED_IMAGES.lookDenimStreet,
    isFavorite: false,
    wearCount: 1,
    lastWornDaysAgo: 28,
  },
  {
    id: 'bottom-parachute',
    slot: '下身',
    category: '本命衣櫃',
    name: '橄欖降落傘褲',
    shortName: '降落傘褲',
    brand: 'URBAN DRAPE',
    colorHex: '#6E775B',
    warmth: 2,
    tags: ['梨形友善', '鬆弛', '街頭', '遮肉'],
    img: STITCH_IMAGES.itemParachutePants,
    modelLookImg: STITCH_IMAGES.modelTryonLook1,
    isFavorite: true,
    wearCount: 11,
    lastWornDaysAgo: 1,
  },
  {
    id: 'bottom-pleated-skirt',
    slot: '下身',
    category: '本命衣櫃',
    name: '可可A字百褶長裙',
    shortName: '可可百褶裙',
    brand: 'MOMO ATELIER',
    colorHex: '#6E4C3E',
    warmth: 2,
    tags: ['溫柔', '學院', '梨形友善', '修身'],
    img: GENERATED_IMAGES.itemPleatedSkirt,
    modelLookImg: GENERATED_IMAGES.lookCreamKnit,
    isFavorite: true,
    wearCount: 4,
    lastWornDaysAgo: 12,
  },
  {
    id: 'bottom-charcoal-cargo',
    slot: '下身',
    category: '本命衣櫃',
    name: '炭灰寬版工裝丹寧',
    shortName: '工裝丹寧褲',
    brand: 'SEOUL ARCHIVE',
    colorHex: '#4F535C',
    warmth: 2,
    tags: ['街頭', '丹寧', '層次'],
    img: GENERATED_IMAGES.lookDenimStreet,
    modelLookImg: GENERATED_IMAGES.lookDenimStreet,
    isFavorite: false,
    wearCount: 0,
    lastWornDaysAgo: 45,
  },
  {
    id: 'acc-silver-necklace',
    slot: '飾品',
    category: '飾品盒',
    name: '銀色層次鎖骨鍊',
    shortName: '銀鎖骨鍊',
    brand: 'LUNAR SILVER',
    colorHex: '#D1D5DB',
    warmth: 1,
    tags: ['銀飾', '都會', '層次', '顯臉小'],
    img: STITCH_IMAGES.itemSilverNecklace,
    isFavorite: true,
    wearCount: 8,
    lastWornDaysAgo: 3,
  },
  {
    id: 'acc-pearl-hoop',
    slot: '飾品',
    category: '飾品盒',
    name: '極簡暖金小圈耳環',
    shortName: '暖金耳環',
    brand: 'MOMO ATELIER',
    colorHex: '#E8C56E',
    warmth: 1,
    tags: ['溫柔', '學院', '鬆弛'],
    img: GENERATED_IMAGES.lookCreamKnit,
    isFavorite: false,
    wearCount: 0,
    lastWornDaysAgo: 36,
  },
  {
    id: 'acc-crossbody-mini',
    slot: '飾品',
    category: '鞋包配件',
    name: '焦糖極簡肩背包',
    shortName: '焦糖小包',
    brand: 'ATELIER NOIR',
    colorHex: '#A66C3E',
    warmth: 1,
    tags: ['溫柔', '輕便', '好走'],
    img: GENERATED_IMAGES.lookCreamKnit,
    isFavorite: true,
    wearCount: 5,
    lastWornDaysAgo: 7,
  },
  {
    id: 'shoe-chunky-loafers',
    slot: '鞋履',
    category: '鞋包配件',
    name: '厚底黑樂福鞋',
    shortName: '厚底樂福',
    brand: 'STEP LAB',
    colorHex: '#27272A',
    warmth: 2,
    tags: ['好走', '都會', '學院', '顯高'],
    img: STITCH_IMAGES.itemChunkyLoafers,
    isFavorite: true,
    wearCount: 12,
    lastWornDaysAgo: 1,
  },
  {
    id: 'shoe-retro-sneaker',
    slot: '鞋履',
    category: '鞋包配件',
    name: '銀灰復古慢跑鞋',
    shortName: '復古球鞋',
    brand: 'STEP LAB',
    colorHex: '#D4D8DF',
    warmth: 2,
    tags: ['街頭', '好走', '輕便', '鬆弛'],
    img: GENERATED_IMAGES.lookDenimStreet,
    isFavorite: false,
    wearCount: 2,
    lastWornDaysAgo: 19,
  },
];

export const DEFAULT_EQUIPPED_LOOK: EquippedLook = {
  上衣: INITIAL_WARDROBE[0],
  下身: INITIAL_WARDROBE[3],
  飾品: INITIAL_WARDROBE[6],
  鞋履: INITIAL_WARDROBE[9],
};

export const DUO_PARTNERS: DuoPartner[] = [
  {
    id: 'partner-lover',
    role: '另一半',
    height: 176,
    styleTag: 'City Boy 寬鬆卡其',
    img: STITCH_IMAGES.communityLookKai,
  },
  {
    id: 'partner-bestie',
    role: '閨蜜',
    height: 160,
    styleTag: '日系溫柔奶油系',
    img: STITCH_IMAGES.communityLookMomo,
  },
  {
    id: 'partner-family',
    role: '家人',
    height: 170,
    styleTag: '簡約丹寧襯衫風',
    img: GENERATED_IMAGES.lookDenimStreet,
  },
];

export const COMMUNITY_LOOKS: CommunityLook[] = [
  {
    id: 'cl-1',
    creator: 'KAI',
    handle: '@kai.ootd',
    height: 176,
    shape: '矩形',
    spotName: '大稻埕河岸咖啡',
    vibe: '河岸微風 City Casual',
    likes: 342,
    previewImg: STITCH_IMAGES.communityLookKai,
    itemIds: {
      上衣: 'top-blazer',
      下身: 'bottom-parachute',
      飾品: 'acc-silver-necklace',
      鞋履: 'shoe-chunky-loafers',
    },
  },
  {
    id: 'cl-2',
    creator: 'MOMO',
    handle: '@momo_style',
    height: 163,
    shape: '梨形',
    spotName: '華山看展・午後',
    vibe: '奶油可可高腰比例',
    likes: 518,
    previewImg: GENERATED_IMAGES.lookCreamKnit,
    itemIds: {
      上衣: 'top-cream-knit',
      下身: 'bottom-pleated-skirt',
      飾品: 'acc-pearl-hoop',
      鞋履: 'shoe-chunky-loafers',
    },
  },
  {
    id: 'cl-3',
    creator: 'RINA',
    handle: '@rina.taipei',
    height: 168,
    shape: '沙漏形',
    spotName: '中山巷弄古著散步',
    vibe: '水洗丹寧街頭感',
    likes: 289,
    previewImg: GENERATED_IMAGES.lookDenimStreet,
    itemIds: {
      上衣: 'top-denim-jacket',
      下身: 'bottom-charcoal-cargo',
      飾品: 'acc-silver-necklace',
      鞋履: 'shoe-retro-sneaker',
    },
  },
  {
    id: 'cl-4',
    creator: 'YUKI',
    handle: '@yuki_daily',
    height: 158,
    shape: '蘋果形',
    spotName: '信義區頂樓餐酒館',
    vibe: '俐落廓形顯高配比',
    likes: 410,
    previewImg: STITCH_IMAGES.modelTryonLook1,
    itemIds: {
      上衣: 'top-blazer',
      下身: 'bottom-parachute',
      飾品: 'acc-silver-necklace',
      鞋履: 'shoe-chunky-loafers',
    },
  },
  {
    id: 'cl-5',
    creator: 'SORA',
    handle: '@sora.fits',
    height: 165,
    shape: '倒三角',
    spotName: '華山看展・午後',
    vibe: '法式慵懶小周末',
    likes: 267,
    previewImg: STITCH_IMAGES.communityLookMomo,
    itemIds: {
      上衣: 'top-cream-knit',
      下身: 'bottom-pleated-skirt',
      飾品: 'acc-crossbody-mini',
      鞋履: 'shoe-chunky-loafers',
    },
  },
];

export function resolveModelPreviewImage(
  items: EquippedLook,
  gender: GenderIdentity = '女性'
): string {
  if (gender === '男性') {
    if (items.上衣.id === 'top-denim-jacket' || items.下身.id === 'bottom-charcoal-cargo') {
      return GENERATED_IMAGES.lookDenimStreet;
    }
    return STITCH_IMAGES.communityLookKai;
  }
  if (gender === '中性風格') {
    if (items.上衣.id === 'top-blazer' && items.下身.id === 'bottom-parachute') {
      return STITCH_IMAGES.modelTryonLook1;
    }
    if (items.上衣.id === 'top-cream-knit' && items.下身.id === 'bottom-pleated-skirt') {
      return GENERATED_IMAGES.lookCreamKnit;
    }
    return GENERATED_IMAGES.lookDenimStreet;
  }
  if (items.上衣.id === 'top-cream-knit' || items.下身.id === 'bottom-pleated-skirt') {
    if (items.上衣.id === 'top-cream-knit' && items.下身.id === 'bottom-pleated-skirt') {
      return GENERATED_IMAGES.lookCreamKnit;
    }
    return items.上衣.modelLookImg || GENERATED_IMAGES.lookCreamKnit;
  }
  if (items.上衣.id === 'top-denim-jacket' || items.下身.id === 'bottom-charcoal-cargo') {
    return GENERATED_IMAGES.lookDenimStreet;
  }
  return items.上衣.modelLookImg || STITCH_IMAGES.modelTryonLook1;
}

export function computeOutfitMatchScore(
  items: EquippedLook,
  spot: DateSpot,
  shape: BodyShape
): number {
  const allTags = new Set<string>([
    ...items.上衣.tags,
    ...items.下身.tags,
    ...items.飾品.tags,
    ...items.鞋履.tags,
  ]);
  let score = 84;
  spot.recommendedTags.forEach((tag) => {
    if (allTags.has(tag)) score += 3;
  });
  if (shape === '梨形' && (items.下身.id === 'bottom-parachute' || items.下身.id === 'bottom-pleated-skirt')) {
    score += 4;
  }
  if (shape === '沙漏形' && items.上衣.id === 'top-cream-knit') {
    score += 4;
  }
  if (spot.temp <= 22 && items.上衣.warmth >= 2) {
    score += 2;
  }
  return Math.min(99, Math.max(78, score));
}

export const SLOT_ORDER: WardrobeSlot[] = ['上衣', '下身', '飾品', '鞋履'];

export const DRESS_CODE_THEMES: {
  id: string;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
  favoredTags: string[];
  partnerRoleBonus: string;
}[] = [
  {
    id: 'earth-cream',
    name: '大地奶油',
    subtitle: '溫柔拿鐵與燕麥層次',
    swatches: ['#F3EAD8', '#8B6B56', '#6E775B'],
    favoredTags: ['溫柔', '鬆弛', '學院', '梨形友善'],
    partnerRoleBonus: '閨蜜',
  },
  {
    id: 'vintage-denim',
    name: '復古丹寧',
    subtitle: '水洗藍與街頭鬆弛感',
    swatches: ['#77A7D8', '#4F535C', '#F8FAFC'],
    favoredTags: ['丹寧', '街頭', '輕便', '好走'],
    partnerRoleBonus: '家人',
  },
  {
    id: 'urban-mono',
    name: '都會黑白',
    subtitle: '炭灰西外搭冷調銀飾',
    swatches: ['#27272A', '#464956', '#D1D5DB'],
    favoredTags: ['都會', '銀飾', '外搭', '層次'],
    partnerRoleBonus: '另一半',
  },
  {
    id: 'soft-blush',
    name: '微甜柔粉',
    subtitle: '粉嫩低飽和約會氛圍',
    swatches: ['#FFD6EA', '#C23878', '#FFF0B3'],
    favoredTags: ['溫柔', '修身', '好走', '鬆弛'],
    partnerRoleBonus: '閨蜜',
  },
];

export function computeDuoHarmony(
  items: EquippedLook,
  themeId: string,
  partnerRole: string
): { score: number; verdict: string } {
  const theme = DRESS_CODE_THEMES.find((t) => t.id === themeId) || DRESS_CODE_THEMES[0];
  const allTags = new Set<string>([
    ...items.上衣.tags,
    ...items.下身.tags,
    ...items.飾品.tags,
    ...items.鞋履.tags,
  ]);
  let score = 84;
  theme.favoredTags.forEach((tag) => {
    if (allTags.has(tag)) score += 3;
  });
  if (partnerRole === theme.partnerRoleBonus) {
    score += 4;
  }
  const finalScore = Math.min(99, Math.max(80, score));
  const verdict =
    finalScore >= 94
      ? `與「${theme.name}」主題默契爆棚，雙人合照零違和！`
      : finalScore >= 88
      ? `色系呼應自然，加一點「${theme.name}」小配件更吸睛。`
      : `建議換上符合「${theme.name}」色調的上衣或下身拉高合拍度。`;
  return { score: finalScore, verdict };
}

export const CITY_WEATHER_PRESETS: { name: string; lat: number; lon: number }[] = [
  { name: '台北', lat: 25.033, lon: 121.5654 },
  { name: '台中', lat: 24.1477, lon: 120.6736 },
  { name: '高雄', lat: 22.6273, lon: 120.3014 },
  { name: '東京', lat: 35.6762, lon: 139.6503 },
  { name: '首爾', lat: 37.5665, lon: 126.978 },
];

export const PET_ACCESSORY_OPTIONS: {
  id: 'none' | 'bow' | 'beret' | 'glasses' | 'cape';
  label: string;
}[] = [
  { id: 'none', label: '自然萌樣' },
  { id: 'bow', label: '星光蝴蝶結' },
  { id: 'beret', label: '法式貝雷帽' },
  { id: 'glasses', label: '愛心墨鏡' },
  { id: 'cape', label: '星辰小披風' },
];

export const DEFAULT_GARMENT_OVERLAYS: Record<
  WardrobeSlot,
  { enabled: boolean; x: number; y: number; scale: number; rotate: number }
> = {
  上衣: { enabled: true, x: 50, y: 40, scale: 50, rotate: 0 },
  下身: { enabled: true, x: 50, y: 69, scale: 48, rotate: 0 },
  飾品: { enabled: true, x: 50, y: 26, scale: 20, rotate: 0 },
  鞋履: { enabled: true, x: 50, y: 89, scale: 28, rotate: 0 },
};

export const SEASON_COLOR_PROFILES: Record<
  'spring' | 'summer' | 'autumn' | 'winter',
  {
    id: 'spring' | 'summer' | 'autumn' | 'winter';
    name: string;
    shortName: string;
    tone: '暖調明亮' | '冷調柔和' | '暖調復古' | '冷調俐落';
    summary: string;
    swatches: string[];
    favoredKeywords: string[];
  }
> = {
  spring: {
    id: 'spring',
    name: '春季暖亮型',
    shortName: '春季暖亮',
    tone: '暖調明亮',
    summary: '奶油白、蜜桃粉、暖金與丹寧藍最能點亮好氣色！',
    swatches: ['#FFF0B3', '#FFB5C8', '#F3EAD8', '#77A7D8'],
    favoredKeywords: ['溫柔', '丹寧', '輕便', '學院'],
  },
  summer: {
    id: 'summer',
    name: '夏季柔冷型',
    shortName: '夏季柔冷',
    tone: '冷調柔和',
    summary: '霧粉、晴空藍、冷銀與燕麥灰能襯出高級清透感。',
    swatches: ['#FFD6EA', '#D8ECFF', '#D1D5DB', '#9CA3AF'],
    favoredKeywords: ['銀飾', '鬆弛', '溫柔', '丹寧'],
  },
  autumn: {
    id: 'autumn',
    name: '秋季復古暖型',
    shortName: '秋季復古',
    tone: '暖調復古',
    summary: '橄欖綠、可可棕、焦糖與暖金飾品特別顯白有質感。',
    swatches: ['#6E775B', '#6E4C3E', '#A66C3E', '#E8C56E'],
    favoredKeywords: ['層次', '外搭', '鬆弛', '學院'],
  },
  winter: {
    id: 'winter',
    name: '冬季俐落冷型',
    shortName: '冬季俐落',
    tone: '冷調俐落',
    summary: '炭灰、純黑、冷銀飾與高對比俐落廓形氣場全開！',
    swatches: ['#27272A', '#464956', '#C23878', '#E5E7EB'],
    favoredKeywords: ['都會', '銀飾', '外搭', '街頭'],
  },
};

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return { h: 0, s: 0, l: 50 };
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function analyzeOutfitColors(
  look: EquippedLook,
  season: 'spring' | 'summer' | 'autumn' | 'winter' | null
): {
  palette: { slot: WardrobeSlot; hex: string; name: string }[];
  harmonyTitle: string;
  harmonyNote: string;
  seasonBonusText: string | null;
} {
  const palette: { slot: WardrobeSlot; hex: string; name: string }[] = [
    { slot: '上衣', hex: look.上衣.colorHex, name: look.上衣.shortName },
    { slot: '下身', hex: look.下身.colorHex, name: look.下身.shortName },
    { slot: '飾品', hex: look.飾品.colorHex, name: look.飾品.shortName },
    { slot: '鞋履', hex: look.鞋履.colorHex, name: look.鞋履.shortName },
  ];

  const hsls = palette.map((p) => hexToHsl(p.hex));
  const colorful = hsls.filter((c) => c.s >= 16);
  const avgSat = Math.round(hsls.reduce((sum, c) => sum + c.s, 0) / hsls.length);
  const lightRange = Math.max(...hsls.map((c) => c.l)) - Math.min(...hsls.map((c) => c.l));

  let harmonyTitle = '低飽和柔光和諧';
  let harmonyNote = '整體彩度溫柔耐看，加上金屬或飾品點綴更有精緻層次。';

  if (colorful.length <= 1) {
    harmonyTitle = '極簡無彩色百搭';
    harmonyNote = '黑灰白基底乾淨俐落，靠剪裁輪廓與配件光澤就能很高級。';
  } else if (avgSat <= 28) {
    harmonyTitle = '莫蘭迪大地柔和系';
    harmonyNote = '奶油、可可或霧感低彩度彼此融合，拍照自帶日韓濾鏡。';
  } else if (lightRange >= 45) {
    harmonyTitle = '明暗對比顯瘦配比';
    harmonyNote = '深淺明度層次分明，能自然拉長身形比例與視覺焦點。';
  } else {
    harmonyTitle = '活潑星光撞色';
    harmonyNote = '色彩富有記憶點，建議鞋履與飾品保持簡約收斂平衡畫面。';
  }

  let seasonBonusText: string | null = null;
  if (season) {
    const profile = SEASON_COLOR_PROFILES[season];
    const tags = new Set([
      ...look.上衣.tags,
      ...look.下身.tags,
      ...look.飾品.tags,
      ...look.鞋履.tags,
    ]);
    const hits = profile.favoredKeywords.filter((k) => tags.has(k)).length;
    seasonBonusText =
      hits >= 2
        ? `超襯你的「${profile.shortName}」膚色光譜！`
        : `符合「${profile.shortName}」清爽比例，可搭${profile.tone}系飾品更提亮。`;
  }

  return { palette, harmonyTitle, harmonyNote, seasonBonusText };
}

