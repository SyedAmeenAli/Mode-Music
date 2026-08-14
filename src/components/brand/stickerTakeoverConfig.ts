// Deterministic sticker-takeover composition — no Math.random(), so server
// and client (and every reload) render an identical, art-directed collage
// instead of an unpredictable one that could also hydration-mismatch.

export type EntrySide =
  | 'left' | 'right' | 'top' | 'bottom'
  | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface StickerConfig {
  id: string;
  label: string;
  variant: 'THERMAL' | 'STAMP' | 'TORN' | 'CIRCULAR' | 'WRISTBAND';
  entrySide: EntrySide;
  /** Landing position, percent of container */
  x: number;
  y: number;
  rotationStart: number;
  rotationEnd: number;
  scale: number;
  /** Timeline offset in seconds — controls the wave structure */
  delay: number;
  duration: number;
  zIndex: number;
  /** Only a handful stay draggable/peelable after landing */
  interactive: boolean;
}

// WAVE 1 (0.0-0.15s): 4 major statement stickers
// WAVE 2 (0.15-0.45s): 6 medium fill stickers
// WAVE 3 (0.45-0.75s): small labels/coordinates finishing the collage
// FINAL BEAT (0.9s): one big signature hit, arrives last, overlapping others
export const DESKTOP_STICKERS: StickerConfig[] = [
  // Wave 1
  { id: 'w1-live', label: 'LIVE FROM INDIA.', variant: 'STAMP', entrySide: 'top-left', x: 8, y: 12, rotationStart: -35, rotationEnd: -11, scale: 1, delay: 0, duration: 0.5, zIndex: 44, interactive: true },
  { id: 'w1-signal', label: 'SIGNAL FOUND.', variant: 'THERMAL', entrySide: 'right', x: 78, y: 18, rotationStart: 22, rotationEnd: 7, scale: 1, delay: 0.04, duration: 0.5, zIndex: 45, interactive: true },
  { id: 'w1-norequests', label: 'NO REQUESTS.', variant: 'TORN', entrySide: 'bottom-left', x: 14, y: 68, rotationStart: -28, rotationEnd: -13, scale: 1, delay: 0.08, duration: 0.55, zIndex: 43, interactive: false },
  { id: 'w1-playloud', label: 'PLAY LOUD.', variant: 'WRISTBAND', entrySide: 'bottom', x: 60, y: 78, rotationStart: 14, rotationEnd: 5, scale: 1, delay: 0.12, duration: 0.5, zIndex: 42, interactive: true },

  // Wave 2
  { id: 'w2-onair', label: 'ON AIR', variant: 'CIRCULAR', entrySide: 'top', x: 45, y: 8, rotationStart: -18, rotationEnd: -6, scale: 0.9, delay: 0.18, duration: 0.45, zIndex: 38, interactive: false },
  { id: 'w2-transmission', label: 'TRANSMISSION', variant: 'THERMAL', entrySide: 'left', x: 4, y: 42, rotationStart: -12, rotationEnd: -4, scale: 0.85, delay: 0.22, duration: 0.45, zIndex: 37, interactive: false },
  { id: 'w2-keepdigging', label: 'KEEP DIGGING.', variant: 'TORN', entrySide: 'top-right', x: 84, y: 44, rotationStart: 24, rotationEnd: 9, scale: 0.9, delay: 0.26, duration: 0.5, zIndex: 36, interactive: false },
  { id: 'w2-nostage', label: 'NO STAGE.', variant: 'STAMP', entrySide: 'bottom-right', x: 70, y: 64, rotationStart: -16, rotationEnd: -7, scale: 0.8, delay: 0.3, duration: 0.45, zIndex: 35, interactive: false },
  { id: 'w2-justthemix', label: 'JUST THE MIX.', variant: 'WRISTBAND', entrySide: 'left', x: 20, y: 30, rotationStart: 19, rotationEnd: 6, scale: 0.85, delay: 0.34, duration: 0.5, zIndex: 34, interactive: false },
  { id: 'w2-archive', label: 'ARCHIVE', variant: 'CIRCULAR', entrySide: 'right', x: 90, y: 58, rotationStart: -22, rotationEnd: -8, scale: 0.75, delay: 0.38, duration: 0.45, zIndex: 33, interactive: false },

  // Wave 3 — small labels / coordinates / barcode marks
  { id: 'w3-bom', label: 'BOM / 19.0760° N', variant: 'THERMAL', entrySide: 'bottom-left', x: 30, y: 88, rotationStart: -9, rotationEnd: -3, scale: 0.65, delay: 0.46, duration: 0.4, zIndex: 30, interactive: false },
  { id: 'w3-del', label: 'DEL / 28.6139° N', variant: 'THERMAL', entrySide: 'top', x: 55, y: 6, rotationStart: 8, rotationEnd: 3, scale: 0.6, delay: 0.5, duration: 0.4, zIndex: 29, interactive: false },
  { id: 'w3-freq', label: 'FREQUENCY', variant: 'CIRCULAR', entrySide: 'bottom', x: 38, y: 82, rotationStart: -13, rotationEnd: -5, scale: 0.6, delay: 0.54, duration: 0.4, zIndex: 28, interactive: false },
  { id: 'w3-o', label: 'O', variant: 'CIRCULAR', entrySide: 'right', x: 62, y: 40, rotationStart: 11, rotationEnd: 4, scale: 0.55, delay: 0.58, duration: 0.4, zIndex: 27, interactive: false },

  // Final beat — arrives last, overlaps two already-landed stickers
  { id: 'final-indiamix', label: 'INDIA, IN THE MIX.', variant: 'STAMP', entrySide: 'top-right', x: 48, y: 26, rotationStart: -20, rotationEnd: -6, scale: 1.15, delay: 0.9, duration: 0.55, zIndex: 50, interactive: true },
];

// Mobile: fewer, shorter travel, no hover-dependent behavior
export const MOBILE_STICKERS: StickerConfig[] = [
  { id: 'm-live', label: 'LIVE FROM INDIA.', variant: 'STAMP', entrySide: 'top-left', x: 12, y: 14, rotationStart: -26, rotationEnd: -10, scale: 0.85, delay: 0, duration: 0.45, zIndex: 44, interactive: true },
  { id: 'm-signal', label: 'SIGNAL FOUND.', variant: 'THERMAL', entrySide: 'right', x: 70, y: 20, rotationStart: 18, rotationEnd: 6, scale: 0.8, delay: 0.05, duration: 0.45, zIndex: 43, interactive: false },
  { id: 'm-playloud', label: 'PLAY LOUD.', variant: 'WRISTBAND', entrySide: 'bottom', x: 55, y: 76, rotationStart: 12, rotationEnd: 4, scale: 0.8, delay: 0.1, duration: 0.45, zIndex: 40, interactive: true },
  { id: 'm-transmission', label: 'TRANSMISSION', variant: 'THERMAL', entrySide: 'left', x: 8, y: 46, rotationStart: -10, rotationEnd: -3, scale: 0.7, delay: 0.16, duration: 0.4, zIndex: 36, interactive: false },
  { id: 'm-onair', label: 'ON AIR', variant: 'CIRCULAR', entrySide: 'top', x: 42, y: 8, rotationStart: -14, rotationEnd: -5, scale: 0.65, delay: 0.22, duration: 0.4, zIndex: 34, interactive: false },
  { id: 'm-bom', label: 'BOM / 19.0760° N', variant: 'THERMAL', entrySide: 'bottom-left', x: 24, y: 88, rotationStart: -8, rotationEnd: -2, scale: 0.55, delay: 0.3, duration: 0.35, zIndex: 30, interactive: false },
  { id: 'm-o', label: 'O', variant: 'CIRCULAR', entrySide: 'right', x: 82, y: 60, rotationStart: 9, rotationEnd: 3, scale: 0.5, delay: 0.36, duration: 0.35, zIndex: 28, interactive: false },
  { id: 'm-final', label: 'INDIA, IN THE MIX.', variant: 'STAMP', entrySide: 'top-right', x: 45, y: 34, rotationStart: -16, rotationEnd: -5, scale: 0.95, delay: 0.6, duration: 0.5, zIndex: 50, interactive: true },
];
