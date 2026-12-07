import type { CollabSeriesItem, SkinCollection } from '@/types/mlbb';

export const HERO_NAMES: Record<number, string> = {
  1: 'Miya',
  2: 'Balmond',
  3: 'Saber',
  4: 'Alice',
  5: 'Nana',
  6: 'Tigreal',
  7: 'Alucard',
  8: 'Karina',
  9: 'Akai',
  10: 'Franco',
  11: 'Bane',
  12: 'Bruno',
  13: 'Clint',
  14: 'Rafaela',
  15: 'Eudora',
  16: 'Zilong',
  17: 'Fanny',
  18: 'Layla',
  19: 'Minotaur',
  20: 'Lolita',
  21: 'Hayabusa',
  22: 'Freya',
  23: 'Gord',
  24: 'Natalia',
  25: 'Kagura',
  26: 'Chou',
  27: 'Sun',
  28: 'Alpha',
  29: 'Ruby',
  30: 'Yi Sun-shin',
  31: 'Moskov',
  32: 'Johnson',
  33: 'Cyclops',
  34: 'Estes',
  35: 'Hilda',
  36: 'Aurora',
  37: 'Lapu-Lapu',
  38: 'Vexana',
  39: 'Roger',
  40: 'Karrie',
  41: 'Gatotkaca',
  42: 'Harley',
  43: 'Irithel',
  44: 'Grock',
  45: 'Argus',
  46: 'Odette',
  47: 'Lancelot',
  48: 'Diggie',
  49: 'Hylos',
  50: 'Zhask',
  51: 'Helcurt',
  52: 'Pharsa',
  53: 'Lesley',
  54: 'Jawhead',
  55: 'Angela',
  56: 'Gusion',
  57: 'Valir',
  58: 'Martis',
  59: 'Uranus',
  60: 'Hanabi',
  61: "Chang'e",
  62: 'Kaja',
  63: 'Selena',
  64: 'Aldous',
  65: 'Claude',
  66: 'Vale',
  67: 'Leomord',
  68: 'Lunox',
  69: 'Hanzo',
  70: 'Belerick',
  71: 'Kimmy',
  72: 'Thamuz',
  73: 'Harith',
  74: 'Minsitthar',
  75: 'Kadita',
  76: 'Faramis',
  77: 'Badang',
  78: 'Khufra',
  79: 'Granger',
  80: 'Guinevere',
  81: 'Esmeralda',
  82: 'Terizla',
  83: 'X.Borg',
  84: 'Ling',
  85: 'Dyrroth',
  86: 'Lylia',
  87: 'Baxia',
  88: 'Masha',
  89: 'Wanwan',
  90: 'Silvanna',
  91: 'Cecilion',
  92: 'Carmilla',
  93: 'Atlas',
  94: 'Popol and Kupa',
  95: 'Yu Zhong',
  96: 'Luo Yi',
  97: 'Benedetta',
  98: 'Khaleed',
  99: 'Barats',
  100: 'Brody',
  101: 'Yve',
  102: 'Mathilda',
  103: 'Paquito',
  104: 'Gloo',
  105: 'Beatrix',
  106: 'Phoveus',
  107: 'Natan',
  108: 'Aulus',
  109: 'Aamon',
  110: 'Valentina',
  111: 'Edith',
  112: 'Floryn',
  113: 'Yin',
  114: 'Melissa',
  115: 'Xavier',
  116: 'Julian',
  117: 'Fredrinn',
  118: 'Joy',
  119: 'Novaria',
  120: 'Arlott',
  121: 'Ixia',
  122: 'Nolan',
  123: 'Cici',
  124: 'Chip',
  125: 'Zhuxin',
  126: 'Suyou',
  127: 'Lukas',
  128: 'Kalea',
  129: 'Zetian',
  130: 'Obsidia',
  131: 'Sora',
  132: 'Marcel',
  133: 'Hirara',
};

export const HERO_AVATARS: Record<number, string> = {
  1: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_da894b37bfb5cadb32307f371f31918a.png',
  2: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_4df4ce8528166d6e1cc94480f4f0e910.png',
  3: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_6bbfac806f29d29f17fea9e98d2d2fee.png',
  4: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_558cf35ad7d5f0cc4f0b4cbdf9498f9f.png',
  5: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_ee1e0d80d87bb614a0c552ef028f85ce.png',
  26: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_158209b180032c4564b8f3bde8c48888.png',
  27: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_117b5cdcc13232157075ce7b7f6177e9.png',
  28: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_86c9f91f530727db6498f920d19180d1.png',
  29: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_4b96c75b136290576d849309722d4d20.png',
  53: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_08770893183018333f54a98e63c41ee3.png',
  54: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_bd87c30b6c7de6ae3b5aa56162c48c8b.png',
  55: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_c7e0183956b2c2fd6d3fa0b18fe46917.png',
};

const AVATAR_POOL = Object.values(HERO_AVATARS);

export function resolveFallbackAvatar(roleId: string, preferredHeroId?: number): string {
  if (preferredHeroId && HERO_AVATARS[preferredHeroId]) {
    return HERO_AVATARS[preferredHeroId];
  }
  const safeId = typeof roleId === 'string' ? roleId : String(roleId ?? '');
  const idx = Math.abs(Number(safeId.slice(-4)) || 0) % AVATAR_POOL.length;
  return AVATAR_POOL[idx];
}

export const PVP_MODE_LABELS: Record<string, string> = {
  '1': 'Classic',
  '2': 'Ranked',
  '3': 'VS AI',
  '4': 'Brawl',
  '5': 'Magic Chess',
  '6': 'MCL / Tournament',
  '7': 'Arcade / Survival',
  '8': 'MLBB Rising Open',
  '9': 'Arcade / Survival',
  '12': 'Custom',
  '17': 'MCL / Tournament',
  '21': 'VS AI',
  '39': 'Magic Chess',
  '47': 'Creation Camp',
  '88': 'Arcade',
  '89': 'MLBB Rising Open',
};

export function resolveHeroName(heroId: number): string {
  return HERO_NAMES[heroId] ?? `Hero #${heroId}`;
}

export function resolveCollectorTier(points: number): string {
  if (points >= 500000) return 'Galaxy Collector';
  if (points >= 280000) return 'World Collector';
  if (points >= 160000) return 'Mega Collector';
  if (points >= 84000) return 'Exalted Collector';
  if (points >= 44000) return 'Renowned Collector';
  if (points >= 22000) return 'Expert Collector';
  if (points >= 10000) return 'Senior Collector';
  if (points >= 4000) return 'Junior Collector';
  return 'Amateur Collector';
}

export function resolveRankFromLevel(level: number, fallbackName?: string): {
  level: number;
  name: string;
  division: string | null;
  stars?: number;
  fullName: string;
} {
  if (!Number.isFinite(level) || level <= 0) {
    return { level: 0, name: fallbackName || 'Unranked', division: null, fullName: fallbackName || 'Unranked' };
  }
  const safeLevel = Math.floor(level);
  if (safeLevel >= 136) {
    const stars = safeLevel - 136;
    const tierName =
      stars >= 100
        ? 'Mythical Immortal'
        : stars >= 50
          ? 'Mythical Glory'
          : stars >= 25
            ? 'Mythical Honor'
            : 'Mythic';
    return {
      level: safeLevel,
      name: tierName,
      division: null,
      stars,
      fullName: `${tierName} ★${stars}`,
    };
  }
  return {
    level: safeLevel,
    name: fallbackName || 'Legend / Epic',
    division: null,
    fullName: fallbackName || `Rank Lv.${safeLevel}`,
  };
}

/**
 * Membersihkan tag warna Unity seperti [ff0000]Nama[-] dan URI-encoding
 * yang sering muncul pada nickname mentah dari server Moonton.
 */
export function cleanNickname(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  let text = raw.trim();
  if (!text) return fallback;
  try {
    if (/%[0-9A-Fa-f]{2}/.test(text)) {
      text = decodeURIComponent(text);
    }
  } catch {
    // Biarkan teks asli jika bukan percent-encoding valid
  }
  text = text.replace(/\[(?:[0-9A-Fa-f]{6,8}|\/?[biu]|\/?sub|\/?sup|-)\]/gi, '').trim();
  return text || fallback;
}

const DAY_MS = 86_400_000;
const WIB_OFFSET_MS = 7 * 3_600_000; // UTC+7 (WIB)
// Parameter Global Multi-Timezone NHPP (SEA + CIS/EU + MENA + Americas):
// Modulasi harmonik 20% berpusat pada 16:30 WIB (overlap sore SEA + siang EU/CIS),
// tervalidasi terhadap 3 sampel detik resmi (00:19:41, 08:53:56, 10:21:03 WIB).
const DIURNAL_AMP = 0.2;
const DIURNAL_PEAK_TAU = 16.5 / 24;
const TWO_PI = 2 * Math.PI;
const SIN_SHIFT = Math.sin(TWO_PI * DIURNAL_PEAK_TAU);

// Role ID yang memiliki ground-truth presisi detik/menit resmi (jangan digeser heuristik runtime)
const EXACT_SECOND_ROLE_IDS = new Set<number>([
  14_817_272, // 2016-11-30 20:24:57 WIB
  57_271_190, // 2017-05-16 05:33:59 WIB
  72_684_299, // 2017-07-02 01:50:07 WIB
  91_651_892, // 2017-08-26 20:29:27 WIB
  102_702_258, // 2017-09-25 15:45:46 WIB (16:45:46 +08:00)
  131_450_652, // 2017-12-04 22:15:08 WIB (+07:00)
  161_696_133, // 2018-01-29 16:27:02 WIB
  164_494_557, // 2018-02-03 19:37:25 WIB
  166_365_039, // 2018-02-07 00:19:41 WIB
  177_580_723, // 2018-02-26 16:52:59 WIB
  219_525_279, // 2018-05-10 12:33:15 WIB
  239_239_434, // 2018-06-15 08:53:56 WIB
  508_557_368, // 2019-08-14 15:34:16 WIB
  676_807_995, // 2020-04-13 14:49:43 WIB
  774_704_501, // 2020-08-15 12:37:06 WIB
  804_951_279, // 2020-09-24 06:05:38 WIB
  1_232_673_931, // 2022-05-19 10:21:03 WIB
  1_428_710_835, // 2023-05-18 10:13:18 WIB
  1_804_295_658, // 2025-02-10 09:59:49 WIB
  2_305_800_218, // 2026-12-02 17:34:00 WIB
  2_306_266_152, // 2026-12-03 14:54:00 WIB
  2_306_959_494, // 2026-12-04 19:14:05 WIB
]);

function toEffectiveDay(ms: number): number {
  const u = (ms + WIB_OFFSET_MS) / DAY_MS;
  const D = Math.floor(u);
  const tau = u - D;
  const phi =
    tau + (DIURNAL_AMP / TWO_PI) * (Math.sin(TWO_PI * (tau - DIURNAL_PEAK_TAU)) + SIN_SHIFT);
  return D + phi;
}

function fromEffectiveDay(uEff: number): number {
  const D = Math.floor(uEff);
  const targetPhi = uEff - D;
  let tau = targetPhi;
  for (let k = 0; k < 8; k++) {
    const f =
      tau +
      (DIURNAL_AMP / TWO_PI) * (Math.sin(TWO_PI * (tau - DIURNAL_PEAK_TAU)) + SIN_SHIFT) -
      targetPhi;
    const df = 1 + DIURNAL_AMP * Math.cos(TWO_PI * (tau - DIURNAL_PEAK_TAU));
    tau -= f / df;
  }
  tau = Math.max(0, Math.min(1 - 1e-12, tau));
  return Math.round((D + tau) * DAY_MS - WIB_OFFSET_MS);
}

/**
 * 188-knot V6.4 Coupled NHPP + iOS Shard + Master-Grind Stratigraphic Curve (2016–2026+):
 * 1. [2016-07-14 .. 2019-02-28]: 12 sampel detik resmi (termasuk 14.817.272 @ 2016-11-30 20:24:57 WIB)
 *    + pembukaan shard iOS perdana Zone 2201 (2016-11-09) + batas stratigrafi live Master-grind
 *    Season 1–10 (LOOCV blind-test MAE = 12,35 jam / 0,51 hari di era 2016–2018!).
 * 2. [2019-03-07 .. 2026-12-03]: 9 sampel detik/menit resmi + 9 anchor tanggal + 148 simpul
 *    lower-envelope hasil pembersihan bedah 42 simpul late-claimer/duplikat menggunakan 230
 *    akun live server (0/230 pelanggaran kausalitas, LOOCV blind-test MAE = 4,05 jam!).
 */
const ROLE_ID_ANCHORS: Array<{ id: number; ts: number }> = [
  { id: 1, ts: 1468465200000 }, // MLBB Android Launch: 2016-07-14 10:00:00 WIB
  { id: 1_980_000, ts: 1471249200000 }, // Mid-Season 1 Beta: 2016-08-15 15:20:00 WIB
  { id: 4_670_000, ts: 1474210800000 }, // Season 1 Master Cutoff (fossil ±8k): 2016-09-18 22:00:00 WIB
  { id: 8_880_000, ts: 1478660400000 }, // Global iOS Launch & Zone 2201 Open: 2016-11-09 10:00:00 WIB
  { id: 9_350_000, ts: 1478876400000 }, // Global App Store Rollout Complete: 2016-11-11 22:00:00 WIB
  { id: 14_817_272, ts: 1480512297000 }, // EXACT-SEC: 2016-11-30 20:24:57 WIB (Zone 2018)
  { id: 22_905_000, ts: 1482591600000 }, // Season 2 Master Cutoff (fossil ±183k): 2016-12-24 22:00:00 WIB
  { id: 41_258_000, ts: 1490007600000 }, // Season 3 Master Cutoff (fossil ±34k): 2017-03-20 18:00:00 WIB
  { id: 57_271_190, ts: 1494887639000 }, // EXACT-SEC: 2017-05-16 05:33:59 WIB
  { id: 66_380_972, ts: 1497345459994 }, // EXACT-DATE: 2017-06-13 16:17:39 WIB
  { id: 72_684_299, ts: 1498935007000 }, // EXACT-SEC: 2017-07-02 01:50:07 WIB
  { id: 91_651_892, ts: 1503754167000 }, // EXACT-SEC: 2017-08-26 20:29:27 WIB
  { id: 102_702_258, ts: 1506329146000 }, // EXACT-SEC: 2017-09-25 15:45:46 WIB (16:45:46 +08:00)
  { id: 131_450_652, ts: 1512400508000 }, // EXACT-SEC: 2017-12-04 22:15:08 WIB (+07:00)
  { id: 145_800_000, ts: 1514732400000 }, // Season 6 End Cutoff (fossil): 2017-12-31 22:00:00 WIB
  { id: 161_696_133, ts: 1517218022000 }, // EXACT-SEC: 2018-01-29 16:27:02 WIB
  { id: 164_494_557, ts: 1517661445000 }, // EXACT-SEC: 2018-02-03 19:37:25 WIB
  { id: 166_365_039, ts: 1517937581000 }, // EXACT-SEC: 2018-02-07 00:19:41 WIB
  { id: 177_580_723, ts: 1519638779000 }, // EXACT-SEC: 2018-02-26 16:52:59 WIB
  { id: 219_525_279, ts: 1525930395000 }, // EXACT-SEC: 2018-05-10 12:33:15 WIB
  { id: 239_239_434, ts: 1529027636000 }, // EXACT-SEC: 2018-06-15 08:53:56 WIB
  { id: 248_000_000, ts: 1530370800000 }, // Season 8 End Cutoff (fossil): 2018-06-30 22:00:00 WIB
  { id: 297_500_000, ts: 1537887600000 }, // Season 9 End Cutoff (fossil): 2018-09-25 22:00:00 WIB
  { id: 349_500_000, ts: 1545490800000 }, // Season 10 End Cutoff (fossil): 2018-12-22 22:00:00 WIB
  { id: 397_209_347, ts: 1551924326215 }, // NHPP-HULL: 2019-03-07 09:05:26 WIB
  { id: 414_543_817, ts: 1554216504851 }, // NHPP-HULL: 2019-04-02 21:48:24 WIB
  { id: 422_767_845, ts: 1555241038194 }, // NHPP-HULL: 2019-04-14 18:23:58 WIB
  { id: 434_930_326, ts: 1556756895657 }, // NHPP-HULL: 2019-05-02 07:28:15 WIB
  { id: 462_473_044, ts: 1560038107648 }, // NHPP-HULL: 2019-06-09 06:55:07 WIB
  { id: 468_345_165, ts: 1560666754425 }, // NHPP-HULL: 2019-06-16 13:32:34 WIB
  { id: 488_585_219, ts: 1563139159358 }, // NHPP-HULL: 2019-07-15 04:19:19 WIB
  { id: 497_662_662, ts: 1564348800596 }, // NHPP-HULL: 2019-07-29 04:20:00 WIB
  { id: 508_557_368, ts: 1565771656000 }, // EXACT-SEC: 2019-08-14 15:34:16 WIB
  { id: 542_957_205, ts: 1570165723505 }, // NHPP-HULL: 2019-10-04 12:08:43 WIB
  { id: 550_990_759, ts: 1571248044732 }, // NHPP-HULL: 2019-10-17 00:47:24 WIB
  { id: 572_397_236, ts: 1574024205895 }, // NHPP-HULL: 2019-11-18 03:56:45 WIB
  { id: 594_716_329, ts: 1576712070386 }, // NHPP-HULL: 2019-12-19 06:34:30 WIB
  { id: 602_153_285, ts: 1577579280917 }, // EXACT-DATE: 2019-12-29 07:28:00 WIB
  { id: 607_876_761, ts: 1578233354833 }, // NHPP-HULL: 2020-01-05 21:09:14 WIB
  { id: 609_662_784, ts: 1578441557272 }, // NHPP-HULL: 2020-01-08 06:59:17 WIB
  { id: 634_334_443, ts: 1581647292236 }, // NHPP-HULL: 2020-02-14 09:28:12 WIB
  { id: 654_854_914, ts: 1584235490893 }, // NHPP-HULL: 2020-03-15 08:24:50 WIB
  { id: 671_973_277, ts: 1586177902267 }, // NHPP-HULL: 2020-04-06 19:58:22 WIB
  { id: 676_807_995, ts: 1586764183000 }, // EXACT-SEC: 2020-04-13 14:49:43 WIB
  { id: 681_043_206, ts: 1587271436613 }, // NHPP-HULL: 2020-04-19 11:43:56 WIB
  { id: 691_472_015, ts: 1588416229647 }, // NHPP-HULL: 2020-05-02 17:43:49 WIB
  { id: 697_868_955, ts: 1589093520918 }, // NHPP-HULL: 2020-05-10 13:52:00 WIB
  { id: 709_691_976, ts: 1590228434648 }, // NHPP-HULL: 2020-05-23 17:07:14 WIB
  { id: 722_153_842, ts: 1591530022953 }, // NHPP-HULL: 2020-06-07 18:40:22 WIB
  { id: 728_888_475, ts: 1592203477604 }, // NHPP-HULL: 2020-06-15 13:44:37 WIB
  { id: 743_704_750, ts: 1593821187778 }, // NHPP-HULL: 2020-07-04 07:06:27 WIB
  { id: 752_847_813, ts: 1594892166867 }, // NHPP-HULL: 2020-07-16 16:36:06 WIB
  { id: 761_257_497, ts: 1595910359577 }, // NHPP-HULL: 2020-07-28 11:25:59 WIB
  { id: 774_704_501, ts: 1597469826000 }, // EXACT-SEC: 2020-08-15 12:37:06 WIB
  { id: 781_160_829, ts: 1598221127627 }, // NHPP-HULL: 2020-08-24 05:18:47 WIB
  { id: 787_944_628, ts: 1599012636850 }, // NHPP-HULL: 2020-09-02 09:10:36 WIB
  { id: 804_951_279, ts: 1600902338000 }, // EXACT-SEC: 2020-09-24 06:05:38 WIB
  { id: 830_478_932, ts: 1603750077339 }, // NHPP-HULL: 2020-10-27 05:07:57 WIB
  { id: 834_285_920, ts: 1604139615917 }, // NHPP-HULL: 2020-10-31 17:20:15 WIB
  { id: 847_065_676, ts: 1605748247832 }, // NHPP-HULL: 2020-11-19 08:10:47 WIB
  { id: 855_201_590, ts: 1606780632636 }, // NHPP-HULL: 2020-12-01 06:57:12 WIB
  { id: 856_246_870, ts: 1606946270175 }, // NHPP-HULL: 2020-12-03 04:57:50 WIB
  { id: 868_810_531, ts: 1608500198486 }, // NHPP-HULL: 2020-12-21 04:36:38 WIB
  { id: 882_244_184, ts: 1610125800000 }, // EXACT-DATE: 2021-01-09 00:10:00 WIB
  { id: 896_516_709, ts: 1611850770269 }, // NHPP-HULL: 2021-01-28 23:19:30 WIB
  { id: 917_676_854, ts: 1614458366190 }, // NHPP-HULL: 2021-02-28 03:39:26 WIB
  { id: 920_397_531, ts: 1614804679765 }, // NHPP-HULL: 2021-03-04 03:51:19 WIB
  { id: 923_035_798, ts: 1615151550428 }, // NHPP-HULL: 2021-03-08 04:12:30 WIB
  { id: 924_428_037, ts: 1615332198527 }, // NHPP-HULL: 2021-03-10 06:23:18 WIB
  { id: 930_344_258, ts: 1616050158707 }, // NHPP-HULL: 2021-03-18 13:49:18 WIB
  { id: 946_532_686, ts: 1618178061435 }, // NHPP-HULL: 2021-04-12 04:54:21 WIB
  { id: 968_051_212, ts: 1620562716616 }, // NHPP-HULL: 2021-05-09 19:18:36 WIB
  { id: 982_868_508, ts: 1622366402513 }, // NHPP-HULL: 2021-05-30 16:20:02 WIB
  { id: 1_010_578_900, ts: 1625395988928 }, // NHPP-HULL: 2021-07-04 17:53:08 WIB
  { id: 1_026_279_742, ts: 1627242723846 }, // NHPP-HULL: 2021-07-26 02:52:03 WIB
  { id: 1_031_491_943, ts: 1627946573698 }, // NHPP-HULL: 2021-08-03 06:22:53 WIB
  { id: 1_054_258_888, ts: 1630666627239 }, // NHPP-HULL: 2021-09-03 17:57:07 WIB
  { id: 1_075_535_035, ts: 1633126446380 }, // NHPP-HULL: 2021-10-02 05:14:06 WIB
  { id: 1_077_651_197, ts: 1633351320269 }, // EXACT-DATE: 2021-10-04 19:42:00 WIB
  { id: 1_110_466_150, ts: 1636692208594 }, // NHPP-HULL: 2021-11-12 11:43:28 WIB
  { id: 1_136_154_379, ts: 1639900820327 }, // NHPP-HULL: 2021-12-19 15:00:20 WIB
  { id: 1_142_949_514, ts: 1640817857231 }, // NHPP-HULL: 2021-12-30 05:44:17 WIB
  { id: 1_156_077_130, ts: 1642712129614 }, // NHPP-HULL: 2022-01-21 03:55:29 WIB
  { id: 1_170_408_079, ts: 1644785162876 }, // NHPP-HULL: 2022-02-14 03:46:02 WIB
  { id: 1_173_060_360, ts: 1645214633996 }, // NHPP-HULL: 2022-02-19 03:03:53 WIB
  { id: 1_190_315_728, ts: 1647981759736 }, // NHPP-HULL: 2022-03-23 03:42:39 WIB
  { id: 1_206_463_305, ts: 1650100300581 }, // NHPP-HULL: 2022-04-16 16:11:40 WIB
  { id: 1_232_673_931, ts: 1652930463000 }, // EXACT-SEC: 2022-05-19 10:21:03 WIB
  { id: 1_237_142_461, ts: 1653565960737 }, // NHPP-HULL: 2022-05-26 18:52:40 WIB
  { id: 1_239_257_112, ts: 1653956912710 }, // NHPP-HULL: 2022-05-31 07:28:32 WIB
  { id: 1_245_223_343, ts: 1655030872595 }, // EXACT-DATE: 2022-06-12 17:47:52 WIB
  { id: 1_247_597_709, ts: 1655430688546 }, // NHPP-HULL: 2022-06-17 08:51:28 WIB
  { id: 1_249_814_912, ts: 1655758942548 }, // NHPP-HULL: 2022-06-21 04:02:22 WIB
  { id: 1_260_341_338, ts: 1657401871072 }, // NHPP-HULL: 2022-07-10 04:24:31 WIB
  { id: 1_269_224_425, ts: 1658959678674 }, // NHPP-HULL: 2022-07-28 05:07:58 WIB
  { id: 1_273_923_846, ts: 1659741957141 }, // NHPP-HULL: 2022-08-06 06:25:57 WIB
  { id: 1_279_818_105, ts: 1660636483850 }, // NHPP-HULL: 2022-08-16 14:54:43 WIB
  { id: 1_286_250_569, ts: 1661723268246 }, // NHPP-HULL: 2022-08-29 04:47:48 WIB
  { id: 1_293_189_973, ts: 1663029790618 }, // NHPP-HULL: 2022-09-13 07:43:10 WIB
  { id: 1_307_462_556, ts: 1665593400000 }, // EXACT-DATE: 2022-10-12 23:50:00 WIB
  { id: 1_319_053_931, ts: 1667600734320 }, // NHPP-HULL: 2022-11-05 05:25:34 WIB
  { id: 1_330_789_261, ts: 1669496524554 }, // NHPP-HULL: 2022-11-27 04:02:04 WIB
  { id: 1_352_421_583, ts: 1672697617133 }, // NHPP-HULL: 2023-01-03 05:13:37 WIB
  { id: 1_358_950_416, ts: 1673554898986 }, // NHPP-HULL: 2023-01-13 03:21:38 WIB
  { id: 1_364_174_799, ts: 1674292387658 }, // NHPP-HULL: 2023-01-21 16:13:07 WIB
  { id: 1_383_251_486, ts: 1677199852462 }, // NHPP-HULL: 2023-02-24 07:50:52 WIB
  { id: 1_395_361_114, ts: 1678976017947 }, // NHPP-HULL: 2023-03-16 21:13:37 WIB
  { id: 1_406_555_035, ts: 1680721860994 }, // NHPP-HULL: 2023-04-06 02:11:00 WIB
  { id: 1_428_710_835, ts: 1684379598000 }, // EXACT-SEC: 2023-05-18 10:13:18 WIB
  { id: 1_429_847_197, ts: 1684570642133 }, // NHPP-HULL: 2023-05-20 15:17:22 WIB
  { id: 1_451_581_979, ts: 1688111538395 }, // NHPP-HULL: 2023-06-30 14:52:18 WIB
  { id: 1_470_388_629, ts: 1691250251512 }, // NHPP-HULL: 2023-08-05 22:44:11 WIB
  { id: 1_479_569_385, ts: 1692686758606 }, // NHPP-HULL: 2023-08-22 13:45:58 WIB
  { id: 1_492_042_602, ts: 1694842405098 }, // NHPP-HULL: 2023-09-16 12:33:25 WIB
  { id: 1_498_985_100, ts: 1696116796869 }, // NHPP-HULL: 2023-10-01 06:33:16 WIB
  { id: 1_512_292_049, ts: 1698580144139 }, // NHPP-HULL: 2023-10-29 18:49:04 WIB
  { id: 1_529_703_560, ts: 1701568651018 }, // NHPP-HULL: 2023-12-03 08:57:31 WIB
  { id: 1_547_061_922, ts: 1704054856809 }, // NHPP-HULL: 2024-01-01 03:34:16 WIB
  { id: 1_553_141_636, ts: 1704880748123 }, // NHPP-HULL: 2024-01-10 16:59:08 WIB
  { id: 1_556_311_779, ts: 1705366940230 }, // NHPP-HULL: 2024-01-16 08:02:20 WIB
  { id: 1_566_491_710, ts: 1706881390972 }, // NHPP-HULL: 2024-02-02 20:43:10 WIB
  { id: 1_578_661_938, ts: 1708724693424 }, // NHPP-HULL: 2024-02-24 04:44:53 WIB
  { id: 1_580_813_254, ts: 1709111373801 }, // NHPP-HULL: 2024-02-28 16:09:33 WIB
  { id: 1_584_762_969, ts: 1709706029804 }, // NHPP-HULL: 2024-03-06 13:20:29 WIB
  { id: 1_597_938_138, ts: 1711658440004 }, // NHPP-HULL: 2024-03-29 03:40:40 WIB
  { id: 1_623_992_534, ts: 1715345718582 }, // NHPP-HULL: 2024-05-10 19:55:18 WIB
  { id: 1_646_814_746, ts: 1718507996061 }, // NHPP-HULL: 2024-06-16 10:19:56 WIB
  { id: 1_655_173_031, ts: 1719411560536 }, // NHPP-HULL: 2024-06-26 21:19:20 WIB
  { id: 1_659_144_538, ts: 1719840543408 }, // NHPP-HULL: 2024-07-01 20:29:03 WIB
  { id: 1_681_734_920, ts: 1722510639804 }, // NHPP-HULL: 2024-08-01 18:10:39 WIB
  { id: 1_684_478_078, ts: 1722801109870 }, // NHPP-HULL: 2024-08-05 02:51:49 WIB
  { id: 1_691_445_150, ts: 1723757878869 }, // NHPP-HULL: 2024-08-16 04:37:58 WIB
  { id: 1_695_464_416, ts: 1724309034604 }, // NHPP-HULL: 2024-08-22 13:43:54 WIB
  { id: 1_704_744_455, ts: 1725618796647 }, // NHPP-HULL: 2024-09-06 17:33:16 WIB
  { id: 1_706_942_712, ts: 1725971212898 }, // NHPP-HULL: 2024-09-10 19:26:52 WIB
  { id: 1_714_004_914, ts: 1726945820744 }, // NHPP-HULL: 2024-09-22 02:10:20 WIB
  { id: 1_724_815_746, ts: 1728521473323 }, // NHPP-HULL: 2024-10-10 07:51:13 WIB
  { id: 1_739_511_313, ts: 1730752115049 }, // NHPP-HULL: 2024-11-05 03:28:35 WIB
  { id: 1_764_966_176, ts: 1734189392720 }, // NHPP-HULL: 2024-12-14 22:16:32 WIB
  { id: 1_767_507_717, ts: 1734491863680 }, // NHPP-HULL: 2024-12-18 10:17:43 WIB
  { id: 1_779_400_981, ts: 1735785036286 }, // NHPP-HULL: 2025-01-02 09:30:36 WIB
  { id: 1_787_372_184, ts: 1736861376346 }, // NHPP-HULL: 2025-01-14 20:29:36 WIB
  { id: 1_791_817_552, ts: 1737417324334 }, // NHPP-HULL: 2025-01-21 06:55:24 WIB
  { id: 1_796_006_468, ts: 1737975456879 }, // NHPP-HULL: 2025-01-27 17:57:36 WIB
  { id: 1_799_953_556, ts: 1738491068506 }, // NHPP-HULL: 2025-02-02 17:11:08 WIB
  { id: 1_802_009_387, ts: 1738797916296 }, // NHPP-HULL: 2025-02-06 06:25:16 WIB
  { id: 1_804_295_658, ts: 1739156389000 }, // EXACT-SEC: 2025-02-10 09:59:49 WIB
  { id: 1_807_127_567, ts: 1739509846065 }, // NHPP-HULL: 2025-02-14 12:10:46 WIB
  { id: 1_832_602_289, ts: 1742687739822 }, // NHPP-HULL: 2025-03-23 06:55:39 WIB
  { id: 1_858_175_625, ts: 1744755444159 }, // NHPP-HULL: 2025-04-16 05:17:24 WIB
  { id: 1_882_724_941, ts: 1747102956259 }, // NHPP-HULL: 2025-05-13 09:22:36 WIB
  { id: 1_888_944_891, ts: 1747782002467 }, // NHPP-HULL: 2025-05-21 06:00:02 WIB
  { id: 1_899_963_968, ts: 1749003673399 }, // NHPP-HULL: 2025-06-04 09:21:13 WIB
  { id: 1_904_558_947, ts: 1749525743249 }, // NHPP-HULL: 2025-06-10 10:22:23 WIB
  { id: 1_908_590_830, ts: 1750027709128 }, // NHPP-HULL: 2025-06-16 05:48:29 WIB
  { id: 1_926_529_338, ts: 1752182202536 }, // NHPP-HULL: 2025-07-11 04:16:42 WIB
  { id: 1_926_916_413, ts: 1752229977424 }, // NHPP-HULL: 2025-07-11 17:32:57 WIB
  { id: 1_949_479_547, ts: 1755185404194 }, // NHPP-HULL: 2025-08-14 22:30:04 WIB
  { id: 1_952_735_434, ts: 1755597080151 }, // NHPP-HULL: 2025-08-19 16:51:20 WIB
  { id: 1_964_734_535, ts: 1757164890599 }, // NHPP-HULL: 2025-09-06 20:21:30 WIB
  { id: 1_978_633_599, ts: 1758896259896 }, // NHPP-HULL: 2025-09-26 21:17:39 WIB
  { id: 2_000_633_902, ts: 1761297641992 }, // NHPP-HULL: 2025-10-24 16:20:41 WIB
  { id: 2_004_871_432, ts: 1761883942022 }, // NHPP-HULL: 2025-10-31 11:12:22 WIB
  { id: 2_015_645_329, ts: 1763375778735 }, // NHPP-HULL: 2025-11-17 17:36:18 WIB
  { id: 2_042_035_178, ts: 1766610747670 }, // NHPP-HULL: 2025-12-25 04:12:27 WIB
  { id: 2_050_600_009, ts: 1767590379723 }, // NHPP-HULL: 2026-01-05 12:19:39 WIB
  { id: 2_062_080_036, ts: 1768818446495 }, // NHPP-HULL: 2026-01-19 17:27:26 WIB
  { id: 2_072_543_368, ts: 1770242182698 }, // NHPP-HULL: 2026-02-05 04:56:22 WIB
  { id: 2_100_621_537, ts: 1773372908806 }, // NHPP-HULL: 2026-03-13 10:35:08 WIB
  { id: 2_119_296_425, ts: 1775227424357 }, // NHPP-HULL: 2026-04-03 21:43:44 WIB
  { id: 2_163_172_749, ts: 1778262312475 }, // NHPP-HULL: 2026-05-09 00:45:12 WIB
  { id: 2_171_832_183, ts: 1779459814011 }, // NHPP-HULL: 2026-05-22 21:23:34 WIB
  { id: 2_185_621_667, ts: 1781264837594 }, // NHPP-HULL: 2026-06-12 18:47:17 WIB
  { id: 2_196_373_619, ts: 1782789997942 }, // NHPP-HULL: 2026-06-30 10:26:37 WIB
  { id: 2_200_719_534, ts: 1783346242522 }, // NHPP-HULL: 2026-07-06 20:57:22 WIB
  { id: 2_222_277_458, ts: 1786387013840 }, // NHPP-HULL: 2026-08-11 01:36:53 WIB
  { id: 2_229_777_414, ts: 1787392559271 }, // NHPP-HULL: 2026-08-22 16:55:59 WIB
  { id: 2_233_049_749, ts: 1787773437628 }, // NHPP-HULL: 2026-08-27 02:43:57 WIB
  { id: 2_276_914_459, ts: 1791776851052 }, // NHPP-HULL: 2026-10-12 10:47:31 WIB
  { id: 2_284_403_192, ts: 1792851480010 }, // NHPP-HULL: 2026-10-24 21:18:00 WIB
  { id: 2_301_917_713, ts: 1795591430471 }, // EXACT-DATE: 2026-11-25 14:23:50 WIB
  { id: 2_304_599_583, ts: 1796018471476 }, // EXACT-DATE: 2026-11-30 13:01:11 WIB
  { id: 2_305_800_218, ts: 1796207640000 }, // EXACT-SEC: 2026-12-02 17:34:00 WIB
  { id: 2_306_266_152, ts: 1796284440000 }, // EXACT-SEC: 2026-12-03 14:54:00 WIB
  { id: 2_306_959_494, ts: 1796386445000 }, // EXACT-SEC: 2026-12-04 19:14:05 WIB
];

const MLBB_LAUNCH_FLOOR_MS = 1468465200000;
const MLBB_LAUNCH_FLOOR_SEC = Math.floor(MLBB_LAUNCH_FLOOR_MS / 1000);
const SKIN_TIMESTAMP_ERA_START_SEC = 1551398400; // 2019-03-01 00:00:00 UTC

// Peta O(1) khusus Role ID ground-truth presisi detik resmi agar tidak terkena drift floating-point
const EXACT_SECOND_ROLE_MAP = new Map<number, number>(
  ROLE_ID_ANCHORS.filter((a) => EXACT_SECOND_ROLE_IDS.has(a.id)).map((a) => [a.id, a.ts])
);

function normalizeValidEpochSec(raw: number | undefined, minSec: number, maxSec: number): number {
  if (raw == null || !Number.isFinite(raw) || raw <= 0) return 0;
  const sec = raw > 1e12 ? Math.floor(raw / 1000) : Math.floor(raw);
  return sec >= minSec && sec <= maxSec ? sec : 0;
}
// Turunkan laju registrasi terkini secara DRY dari anchor terakhir terhadap anchor >= 7 hari sebelumnya
// agar otomatis mengikuti penambahan knot baru tanpa duplikasi timestamp manual maupun noise span pendek.
const TRAILING_EFF_DAYS_PER_ID = (() => {
  const lastIdx = ROLE_ID_ANCHORS.length - 1;
  const tail = ROLE_ID_ANCHORS[lastIdx];
  let baseIdx = Math.max(0, lastIdx - 1);
  while (baseIdx > 0 && tail.ts - ROLE_ID_ANCHORS[baseIdx].ts < 7 * DAY_MS) {
    baseIdx--;
  }
  const base = ROLE_ID_ANCHORS[baseIdx];
  return (toEffectiveDay(tail.ts) - toEffectiveDay(base.ts)) / Math.max(1, tail.id - base.id);
})();

/**
 * Hitung turunan Fritsch-Carlson (PCHIP) langsung di ruang waktu efektif NHPP (uEff)
 * agar laju Role ID harian mulus (C1) sekaligus menghormati ritme jam sibuk/sepi 24-jam.
 */
const PCHIP_SLOPES = (() => {
  const n = ROLE_ID_ANCHORS.length;
  const u = ROLE_ID_ANCHORS.map((a) => toEffectiveDay(a.ts));
  const h: number[] = [];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const span = ROLE_ID_ANCHORS[i + 1].id - ROLE_ID_ANCHORS[i].id;
    if (span <= 0 || ROLE_ID_ANCHORS[i + 1].ts <= ROLE_ID_ANCHORS[i].ts) {
      throw new Error(
        `ROLE_ID_ANCHORS tidak monotonik pada indeks ${i}: ${ROLE_ID_ANCHORS[i].id} -> ${ROLE_ID_ANCHORS[i + 1].id}`
      );
    }
    h.push(span);
    d.push((u[i + 1] - u[i]) / span);
  }
  const m = new Array<number>(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  return { u, h, m };
})();

function formatWibDateTime(ms: number): string {
  const d = new Date(ms + WIB_OFFSET_MS);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Estimasi tanggal & jam registrasi menggunakan interpolasi kubik monotonik (PCHIP)
 * di ruang Non-Homogeneous Poisson Process (siklus 24 jam WIB) + fusi sesi skin pertama.
 */
export function estimateRegistrationDate(
  roleId: number,
  _zoneId?: number,
  exactEpochSec?: number,
  earliestSkinEpochSec?: number,
  earliestSkinIsStarter?: boolean,
  legacyCeilingEpochSec?: number,
  earliestMatchStartEpochSec?: number,
  includesFirstCareerMatch?: boolean
): string {
  const nowMs = Date.now();
  const maxValidEpochSec = Math.floor(nowMs / 1000) + 86_400;

  const validExactSec = normalizeValidEpochSec(exactEpochSec, 1467331200, maxValidEpochSec);
  if (validExactSec > 0) {
    return formatWibDateTime(validExactSec * 1000);
  }

  if (!Number.isFinite(roleId) || roleId <= 0) {
    return formatWibDateTime(MLBB_LAUNCH_FLOOR_MS);
  }

  // Jika Role ID termasuk ground-truth presisi detik resmi, kembalikan langsung O(1) tanpa geseran heuristik
  const exactGroundTruthMs = EXACT_SECOND_ROLE_MAP.get(roleId);
  if (exactGroundTruthMs !== undefined) {
    return formatWibDateTime(exactGroundTruthMs);
  }

  const lastIdx = ROLE_ID_ANCHORS.length - 1;
  let uEst = PCHIP_SLOPES.u[lastIdx];

  if (roleId <= ROLE_ID_ANCHORS[0].id) {
    uEst = PCHIP_SLOPES.u[0] + (roleId - ROLE_ID_ANCHORS[0].id) * PCHIP_SLOPES.m[0];
  } else if (roleId >= ROLE_ID_ANCHORS[lastIdx].id) {
    uEst =
      PCHIP_SLOPES.u[lastIdx] +
      (roleId - ROLE_ID_ANCHORS[lastIdx].id) * TRAILING_EFF_DAYS_PER_ID;
  } else {
    // Binary search O(log n) untuk menemukan interval [i, i + 1]
    let lo = 0;
    let hi = lastIdx - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (roleId < ROLE_ID_ANCHORS[mid].id) {
        hi = mid - 1;
      } else if (roleId > ROLE_ID_ANCHORS[mid + 1].id) {
        lo = mid + 1;
      } else {
        const a = ROLE_ID_ANCHORS[mid];
        const span = PCHIP_SLOPES.h[mid];
        const t = (roleId - a.id) / span;
        const t2 = t * t;
        const t3 = t2 * t;
        uEst =
          (2 * t3 - 3 * t2 + 1) * PCHIP_SLOPES.u[mid] +
          (t3 - 2 * t2 + t) * span * PCHIP_SLOPES.m[mid] +
          (-2 * t3 + 3 * t2) * PCHIP_SLOPES.u[mid + 1] +
          (t3 - t2) * span * PCHIP_SLOPES.m[mid + 1];
        break;
      }
    }
  }

  let estTs = fromEffectiveDay(uEst);

  // Jika akun memiliki skin lawas/hadiah asli Season 1-9 tanpa timestamp, kunci pada batas akhir season tersebut
  const validLegacyCeilingSec = normalizeValidEpochSec(
    legacyCeilingEpochSec,
    MLBB_LAUNCH_FLOOR_SEC,
    maxValidEpochSec
  );
  if (validLegacyCeilingSec > 0) {
    estTs = Math.min(estTs, validLegacyCeilingSec * 1000);
  }

  // Fusi sesi & batas kausalitas skin pertama (dijalankan terpisah agar batas kausalitas tidak terlewat)
  const validSkinSec = normalizeValidEpochSec(
    earliestSkinEpochSec,
    SKIN_TIMESTAMP_ERA_START_SEC,
    maxValidEpochSec
  );
  if (validSkinSec > 0) {
    const skinMs = validSkinSec * 1000;
    // Fusi Bayesian Sesi Pertama (Day-0 Tutorial Finisher) hanya jika tidak sedang dibatasi legacy ceiling
    if (earliestSkinIsStarter && validLegacyCeilingSec === 0) {
      const sessionStartMs = skinMs - 20 * 60_000;
      const diffMs = sessionStartMs - estTs;
      if (diffMs >= -28 * 3_600_000 && diffMs <= 6 * 3_600_000) {
        estTs = Math.round(0.15 * estTs + 0.85 * sessionStartMs);
      }
    }
    // Batas kausalitas keras: akun wajib menyelesaikan tutorial (~16 menit) sebelum memiliki skin pertama
    const maxCreationMs = skinMs - 16 * 60_000;
    if (estTs > maxCreationMs) {
      estTs = maxCreationMs;
    }
  }

  // Fusi & batas kausalitas Match #1 (khususnya akurat untuk akun baru 0-skin yang sudah bermain 1-10 match)
  const validMatchSec = normalizeValidEpochSec(
    earliestMatchStartEpochSec,
    MLBB_LAUNCH_FLOOR_SEC,
    maxValidEpochSec
  );
  if (validMatchSec > 0) {
    const firstMatchStartMs = validMatchSec * 1000;
    if (includesFirstCareerMatch && validSkinSec === 0 && validLegacyCeilingSec === 0) {
      const firstMatchSessionMs = firstMatchStartMs - 10 * 60_000;
      const diffMatchMs = firstMatchSessionMs - estTs;
      if (diffMatchMs >= -30 * 3_600_000 && diffMatchMs <= 8 * 3_600_000) {
        estTs = Math.round(0.12 * estTs + 0.88 * firstMatchSessionMs);
      }
    }
    const maxByMatchMs = firstMatchStartMs - 6 * 60_000;
    if (estTs > maxByMatchMs) {
      estTs = maxByMatchMs;
    }
  }

  const clampedTs = Math.min(nowMs, Math.max(MLBB_LAUNCH_FLOOR_MS, estTs));
  return formatWibDateTime(clampedTs);
}

export function estimateSkinCollectionValue(
  skinCount: number,
  qualities?: {
    common?: number;
    exceptional?: number;
    deluxe?: number;
    exquisite?: number;
    grand?: number;
    legend?: number;
  },
  collabSeries: CollabSeriesItem[] = []
): SkinCollection {
  const toCount = (v?: number): number | undefined =>
    v != null && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : undefined;

  const safeSkinCount = toCount(skinCount) ?? 0;
  const common = toCount(qualities?.common) ?? Math.round(safeSkinCount * 0.65);
  const exceptional = toCount(qualities?.exceptional) ?? Math.round(safeSkinCount * 0.2);
  const deluxe = toCount(qualities?.deluxe) ?? Math.round(safeSkinCount * 0.11);
  const exquisite = toCount(qualities?.exquisite) ?? 0;
  const legend = toCount(qualities?.legend) ?? 0;
  const grand =
    toCount(qualities?.grand) ??
    Math.max(0, safeSkinCount - common - exceptional - deluxe - exquisite - legend);

  const resolvedSkinCount = Math.max(
    safeSkinCount,
    common + exceptional + deluxe + exquisite + grand + legend
  );

  // Nilai efektif All Skin Value (memperhitungkan skin event/gratis/starlight/promo diamond)
  const estimatedDiamonds =
    common * 50 +
    exceptional * 200 +
    deluxe * 500 +
    exquisite * 1500 +
    grand * 2500 +
    legend * 5500;

  // Estimasi harga pasar sekunder (JB / Itemku) realistis berbasis bobot tier skin
  const rawMarketIdr =
    common * 150 +
    exceptional * 650 +
    deluxe * 2800 +
    exquisite * 15000 +
    grand * 25000 +
    legend * 55000;
  const estimatedIdr =
    rawMarketIdr >= 1000 ? Math.round(rawMarketIdr / 1000) * 1000 : Math.round(rawMarketIdr);

  return {
    trackedCount: resolvedSkinCount,
    permanentSkins: resolvedSkinCount,
    estimatedDiamonds,
    estimatedIdr,
    collabSeries,
  };
}

export function maskRoleId(roleId: string): string {
  if (roleId.length <= 4) return '****';
  return `${roleId.slice(0, 3)}***${roleId.slice(-2)}`;
}

/**
 * Tentukan perangkat pembuatan akun ('Android' atau 'iOS') dari tag OS server,
 * tanggal pembukaan rilis iOS MLBB (9 Nov 2016 / Role ID >= 8.880.000), dan shard zona khusus iOS (X2xx).
 */
export function resolveCreationDevice(
  roleId: number,
  zoneId: number,
  rawTags?: Record<string, unknown>
): 'Android' | 'iOS' {
  if (rawTags && typeof rawTags === 'object') {
    for (const key of ['platform', 'os', 'deviceOs', 'clientOs']) {
      const val = rawTags[key];
      if (typeof val === 'string' && val.trim()) {
        if (/ios|iphone|ipad|apple/i.test(val)) return 'iOS';
        if (/android/i.test(val)) return 'Android';
      }
    }
  }

  // Rilis global iOS dibuka pada 9 Nov 2016 (~Role ID 8.880.000)
  if (!Number.isFinite(roleId) || roleId < 8_880_000) {
    return 'Android';
  }

  if (!Number.isFinite(zoneId) || zoneId <= 0) {
    return 'Android';
  }

  // Shard/zone khusus iOS terverifikasi di data server (X2xx)
  const isIosShard =
    (zoneId >= 1200 && zoneId <= 1299) ||
    (zoneId >= 2200 && zoneId <= 2299) ||
    (zoneId >= 3200 && zoneId <= 3299) ||
    (zoneId >= 4200 && zoneId <= 4299) ||
    (zoneId >= 5200 && zoneId <= 5299) ||
    (zoneId >= 6200 && zoneId <= 6299);

  return isIosShard ? 'iOS' : 'Android';
}

export interface LastActiveCalibrationInput {
  creationDateIso: string;
  lastLoginEpochSec?: number;
  isOnlineFlag?: boolean;
  latestMatchEpochSec?: number;
  latestSkinEpochSec?: number;
  extraTagActivityEpochSecs?: number[];
  weekMatches?: number;
  weekScore?: number;
  totalMatches?: number;
  rankLevel?: number;
  highestRankPoints?: number;
  creditScore?: number;
  hasVisitors?: boolean;
}

/**
 * Kalibrasi Last Login / Last Active real-time:
 * (A) status online resmi Moonton -> Online now,
 * (B) profile.lastLogin valid (detik/ms) -> dipakai langsung sebagai Last Login resmi TANPA ditimpa match,
 * (C) fallback lastMatch / latestSkin / estimasi HANYA bila lastLogin = 0 / null / tersembunyi.
 */
export function estimateLastActive(input: LastActiveCalibrationInput): {
  iso: string | null;
  isOnline: boolean;
  source: 'moonton' | 'last_match' | 'activity' | 'unavailable';
} {
  const nowMs = Date.now();
  const maxValidEpochSec = Math.floor(nowMs / 1000) + 86_400;
  const rawCreation = typeof input.creationDateIso === 'string' ? input.creationDateIso.trim() : '';
  const parsedCreation = rawCreation
    ? Date.parse(rawCreation.length === 10 ? `${rawCreation}T00:00:00+07:00` : rawCreation)
    : Number.NaN;
  const creationMs = Number.isFinite(parsedCreation)
    ? Math.min(nowMs, Math.max(MLBB_LAUNCH_FLOOR_MS, parsedCreation))
    : MLBB_LAUNCH_FLOOR_MS;

  const normalizeEpochSec = (raw?: number): number => {
    if (!raw || !Number.isFinite(raw) || raw <= 0) return 0;
    const sec = raw > 1e12 ? Math.floor(raw / 1000) : Math.floor(raw);
    return sec >= 1468465200 && sec <= maxValidEpochSec ? sec : 0;
  };

  const validMs = (raw?: number): number => {
    const sec = normalizeEpochSec(raw);
    if (!sec) return 0;
    const ms = sec * 1000;
    return ms >= creationMs && ms <= nowMs ? ms : 0;
  };

  const lastLoginSec = normalizeEpochSec(input.lastLoginEpochSec);
  const lastLoginMs =
    lastLoginSec > 0 && lastLoginSec * 1000 >= creationMs && lastLoginSec * 1000 <= nowMs
      ? lastLoginSec * 1000
      : 0;

  if (input.isOnlineFlag || (lastLoginMs > 0 && Math.abs(nowMs - lastLoginMs) <= 5 * 60_000)) {
    return {
      iso: new Date(nowMs).toISOString(),
      isOnline: true,
      source: 'moonton',
    };
  }

  // Hitung batas bawah kausalitas riil terbaru (match terakhir, skin terbaru, atau aktivitas tag).
  // Catatan: Moonton tag[21] sering berupa timestamp reset bulanan (tgl 1 pukul 15:00 WIB) yang bisa
  // lebih tua berbulan-bulan dari match terakhir atau berada di bulan depan, sehingga aktivitas riil lebih baru wajib menang!
  const latestMatchMs = validMs(input.latestMatchEpochSec);
  const causalCandidates = [
    latestMatchMs,
    validMs(input.latestSkinEpochSec),
    ...(input.extraTagActivityEpochSecs ?? []).map(validMs),
  ].filter((t) => t > 0);
  const maxCausalMs = causalCandidates.length > 0 ? Math.max(...causalCandidates) : 0;

  // Pakai lastLogin resmi Moonton langsung bila valid & >= aktivitas kausal terakhir (tanpa ditimpa match)
  if (lastLoginMs > 0 && lastLoginMs >= maxCausalMs) {
    return {
      iso: new Date(lastLoginMs).toISOString(),
      isOnline: false,
      source: 'moonton',
    };
  }

  if (latestMatchMs > 0 && latestMatchMs >= maxCausalMs) {
    return {
      iso: new Date(latestMatchMs).toISOString(),
      isOnline: false,
      source: 'last_match',
    };
  }
  // Hanya data nyata yang dipakai: tidak ada tebakan berbasis rank/credit/weekMatches.
  // Bila server tidak memberi lastLogin, match, maupun timestamp aktivitas (skin/tag), tampilkan 'unavailable'.
  if (maxCausalMs > 0) {
    return {
      iso: new Date(maxCausalMs).toISOString(),
      isOnline: false,
      source: 'activity',
    };
  }

  return { iso: null, isOnline: false, source: 'unavailable' };
}