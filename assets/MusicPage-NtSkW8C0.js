import { c as createLucideIcon, y as useConstant, j as jsxRuntimeExports, z as useMusicContext, d as useAppContext, w as ChevronRight, X, A as AnimatePresence, m as motion, I as Input, B as Button, r as Check, M as Music, D as Shuffle, P as Pause, f as Play, x as Search, E as RgbColorWheelPicker, G as buildPlaylistBgFromHex, H as generateRandomLightVibgyorBg, J as LoaderCircle, K as fetchPlaylistClientSide, N as fetchVideoMetadataClientSide, O as searchYouTubeVideos } from "./index-GQEXMc7t.js";
import { b as reactExports, d as reactDomExports } from "./vendor-charts-B5yj8cA-.js";
import { L as Library, R as Radio } from "./radio-D4itXmdQ.js";
import { P as Plus } from "./plus-CF0lxD4I.js";
import { P as Pencil } from "./pencil-Ln_itOnZ.js";
import { T as Trash2 } from "./trash-2-Db0k6U40.js";
import { C as Clock } from "./clock-C7oL8abt.js";
import { E as EllipsisVertical } from "./ellipsis-vertical-B-aM5YdP.js";
import { Y as Youtube } from "./youtube-D6ocdyiB.js";
import { U as Upload } from "./upload-Cq9Iv_Zi.js";
import { R as ReorderGroup, a as ReorderItem } from "./Item-B0SY0-7T.js";
import "./vendor-firebase-C_hAKoH5.js";
const __iconNode$1 = [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
];
const ImagePlus = createLucideIcon("image-plus", __iconNode$1);
const __iconNode = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode);
class DragControls {
  constructor() {
    this.componentControls = /* @__PURE__ */ new Set();
  }
  /**
   * Subscribe a component's internal `VisualElementDragControls` to the user-facing API.
   *
   * @internal
   */
  subscribe(controls) {
    this.componentControls.add(controls);
    return () => this.componentControls.delete(controls);
  }
  /**
   * Start a drag gesture on every `motion` component that has this set of drag controls
   * passed into it via the `dragControls` prop.
   *
   * ```jsx
   * dragControls.start(e, {
   *   snapToCursor: true
   * })
   * ```
   *
   * @param event - PointerEvent
   * @param options - Options
   *
   * @public
   */
  start(event, options) {
    this.componentControls.forEach((controls) => {
      controls.start(event.nativeEvent || event, options);
    });
  }
  /**
   * Cancels a drag gesture.
   *
   * ```jsx
   * dragControls.cancel()
   * ```
   *
   * @public
   */
  cancel() {
    this.componentControls.forEach((controls) => {
      controls.cancel();
    });
  }
  /**
   * Stops a drag gesture.
   *
   * ```jsx
   * dragControls.stop()
   * ```
   *
   * @public
   */
  stop() {
    this.componentControls.forEach((controls) => {
      controls.stop();
    });
  }
}
const createDragControls = () => new DragControls();
function useDragControls() {
  return useConstant(createDragControls);
}
const MOOD_CONFIGS = {
  english: {
    hue: 192,
    hueSpread: 28,
    shiftOnBeat: 22,
    saturation: 0.94,
    bpm: 116,
    drive: 1.08,
    kickPattern: [1, 0, 0.18, 0.45, 0.96, 0, 0.34, 0.12],
    snarePattern: [0, 0, 0.96, 0.16, 0, 0.24, 1, 0.32],
    hatPattern: [0.74, 0.28, 0.64, 0.36, 0.8, 0.3, 0.72, 0.46, 0.74, 0.28, 0.66, 0.38, 0.86, 0.36, 0.76, 0.52],
    melodySpeed: 1.25,
    swing: 0.07
  },
  calm: {
    hue: 168,
    hueSpread: 24,
    shiftOnBeat: 12,
    saturation: 0.8,
    bpm: 74,
    drive: 0.84,
    kickPattern: [0.72, 0, 0, 0.12, 0.52, 0, 0, 0],
    snarePattern: [0, 0, 0.44, 0, 0, 0, 0.48, 0],
    hatPattern: [0.34, 0.06, 0.26, 0.06, 0.36, 0.06, 0.26, 0.12, 0.34, 0.06, 0.28, 0.08, 0.38, 0.08, 0.28, 0.1],
    melodySpeed: 0.75,
    swing: 0.04
  },
  party: {
    hue: 312,
    hueSpread: 48,
    shiftOnBeat: 34,
    saturation: 0.98,
    bpm: 128,
    drive: 1.22,
    kickPattern: [1, 0.2, 0.96, 0.26, 1, 0.18, 0.96, 0.58],
    snarePattern: [0, 0.14, 1, 0.32, 0, 0.28, 1, 0.46],
    hatPattern: [0.78, 0.42, 0.98, 0.5, 0.8, 0.44, 0.98, 0.58, 0.78, 0.42, 0.98, 0.52, 0.86, 0.54, 1, 0.7],
    melodySpeed: 1.55,
    swing: 0.05
  },
  sad: {
    hue: 222,
    hueSpread: 22,
    shiftOnBeat: 12,
    saturation: 0.84,
    bpm: 78,
    drive: 0.86,
    kickPattern: [0.84, 0, 0, 0.26, 0.66, 0, 0, 0],
    snarePattern: [0, 0, 0.6, 0, 0, 0, 0.66, 0.14],
    hatPattern: [0.38, 0.12, 0.34, 0.1, 0.4, 0.14, 0.32, 0.16, 0.38, 0.12, 0.34, 0.12, 0.44, 0.16, 0.36, 0.2],
    melodySpeed: 0.82,
    swing: 0.06
  },
  hindi: {
    hue: 28,
    hueSpread: 36,
    shiftOnBeat: 24,
    saturation: 0.94,
    bpm: 104,
    drive: 1.1,
    kickPattern: [1, 0, 0.26, 0.62, 0.94, 0, 0.46, 0.24],
    snarePattern: [0, 0.24, 0.88, 0, 0.32, 0, 0.96, 0.4],
    hatPattern: [0.68, 0.34, 0.56, 0.48, 0.74, 0.3, 0.62, 0.44, 0.68, 0.36, 0.58, 0.5, 0.8, 0.38, 0.66, 0.52],
    melodySpeed: 1.16,
    swing: 0.12
  }
};
const TAILWIND_HUES = {
  violet: 262,
  purple: 274,
  indigo: 238,
  blue: 217,
  sky: 199,
  cyan: 188,
  teal: 173,
  emerald: 158,
  green: 142,
  lime: 84,
  yellow: 48,
  amber: 38,
  orange: 26,
  red: 0,
  rose: 348,
  pink: 330
};
function hexToHslSimple(hex) {
  const m = hex.match(/#([0-9a-f]{6})/i);
  if (!m) return null;
  const r = parseInt(m[1].slice(0, 2), 16) / 255;
  const g = parseInt(m[1].slice(2, 4), 16) / 255;
  const b = parseInt(m[1].slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;
  if (d === 0) return { h: 0, l };
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h, l };
}
function parseBackgroundTheme(hint) {
  const hexParsed = hexToHslSimple(hint);
  if (hexParsed) {
    return { isLight: hexParsed.l >= 0.56, hue: hexParsed.h };
  }
  const shades = (hint.match(/-(100|200|300|400|500|600|700|800|900)\b/g) || []).map(
    (s) => Number(s.slice(1))
  );
  const isLight = shades.length > 0 ? shades.reduce((a, b) => a + b, 0) / shades.length <= 420 : false;
  const lower = hint.toLowerCase();
  const matchedHues = [];
  for (const [name, hue] of Object.entries(TAILWIND_HUES)) {
    if (lower.includes(`-${name}-`)) matchedHues.push(hue);
  }
  if (matchedHues.length === 0) return { isLight, hue: null };
  let sx = 0, sy = 0;
  for (const h of matchedHues) {
    const rad = h * Math.PI / 180;
    sx += Math.cos(rad);
    sy += Math.sin(rad);
  }
  return { isLight, hue: (Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360 };
}
function hueDistance(a, b) {
  return Math.abs(((a - b) % 360 + 540) % 360 - 180);
}
const VIBGYOR_HUES = [275, 245, 212, 140, 52, 28, 4];
const MOOD_VIBGYOR_INDEX = {
  sad: 0.2,
  // Violet -> Indigo
  english: 2,
  // Blue
  calm: 3,
  // Green / Emerald
  hindi: 4.8,
  // Yellow -> Orange
  party: 5.8
  // Orange -> Red
};
function sampleVibgyorHue(pos) {
  const n = VIBGYOR_HUES.length;
  const wrapped = (pos % n + n) % n;
  const i0 = Math.floor(wrapped);
  const i1 = (i0 + 1) % n;
  const frac = wrapped - i0;
  const h0 = VIBGYOR_HUES[i0];
  const h1 = VIBGYOR_HUES[i1];
  let diff = h1 - h0;
  if (i0 === n - 1) {
    diff = -((h0 + 360 - h1) % 360);
  }
  return ((h0 + diff * frac) % 360 + 360) % 360;
}
function harmonizeVibgyorIndex(vibIdx, bgHue, isLight) {
  if (bgHue === null) return sampleVibgyorHue(vibIdx);
  let candidate = sampleVibgyorHue(vibIdx);
  const minSep = isLight ? 72 : 60;
  if (hueDistance(candidate, bgHue) >= minSep) return candidate;
  for (let step = 0.25; step <= 3.5; step += 0.25) {
    const next = sampleVibgyorHue(vibIdx + step);
    if (hueDistance(next, bgHue) >= minSep) return next;
  }
  return candidate;
}
function hslToRgb(h, s, l) {
  const hn = (h % 360 + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255)
  };
}
function rgba(c, a) {
  return `rgba(${c.r},${c.g},${c.b},${a.toFixed(3)})`;
}
function classifyMoodFromMeta(meta) {
  if (!meta) return "english";
  const text = `${meta.title || ""} ${meta.artist || ""} ${(meta.tags || []).join(" ")} ${meta.description || ""}`.toLowerCase();
  if (/mantra|bhajan|aarti|meditat|spiritual|\bom\b|flute|bansuri|relax|calm|sleep|study|lofi|lo-fi|ambient|rain|nature|piano|healing|chakra|zen|peace|soft|chill|instrumental|krishna|shiva|hanuman|gayatri|sufi/.test(text)) return "calm";
  if (/party|edm|dance|club|\bdj\b|remix|phonk|trap|bass boost|drop|workout|gym|hype|festival|rave|electro|house|techno|dubstep|banger|mashup/.test(text)) return "party";
  if (/sad|heartbreak|broken|alone|cry|tears|dard|bewafa|tanhai|judai|yaad|alvida|hurt|miss you|depress|emotional|lonely|pain|grief|sorry|goodbye|slowed|reverb/.test(text)) return "sad";
  if (/[\u0900-\u097F]/.test(text) || /hindi|bollywood|punjabi|desi|ghazal|qawwali|arijit|shreya|neha kakkar|atif|kishore|lata|rafi|\bkk\b|jubin|vishal|pritam|rahman|t-series|zeemusic|diljit|ap dhillon|badshah|honey singh|bhojpuri|marathi|tamil|telugu/.test(text)) return "hindi";
  return "english";
}
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
function MusicSpectrum3D({
  isPlaying,
  analyserNode,
  hasLiveAnalyser = false,
  volume = 1,
  isMuted = false,
  backgroundHint = "",
  trackMeta = null,
  progress = 0,
  duration = 0,
  className = ""
}) {
  const canvasRef = reactExports.useRef(null);
  const isPlayingRef = reactExports.useRef(isPlaying);
  const analyserRef = reactExports.useRef(analyserNode ?? null);
  const hasLiveAnalyserRef = reactExports.useRef(hasLiveAnalyser);
  const volumeRef = reactExports.useRef(volume);
  const isMutedRef = reactExports.useRef(isMuted);
  const progressRef = reactExports.useRef(progress);
  const durationRef = reactExports.useRef(duration);
  const bgThemeRef = reactExports.useRef(parseBackgroundTheme(backgroundHint));
  const metaMoodRef = reactExports.useRef(classifyMoodFromMeta(trackMeta));
  const clockSyncRef = reactExports.useRef({ lastProgress: progress, lastPerf: performance.now() });
  if (Math.abs(progress - clockSyncRef.current.lastProgress) > 1e-3) {
    clockSyncRef.current.lastProgress = progress;
    clockSyncRef.current.lastPerf = performance.now();
  }
  isPlayingRef.current = isPlaying;
  analyserRef.current = analyserNode ?? null;
  hasLiveAnalyserRef.current = hasLiveAnalyser;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;
  progressRef.current = progress;
  durationRef.current = duration;
  const metaKey = `${trackMeta?.title || ""}|${trackMeta?.artist || ""}|${(trackMeta?.tags || []).join(",")}`;
  reactExports.useEffect(() => {
    bgThemeRef.current = parseBackgroundTheme(backgroundHint);
    metaMoodRef.current = classifyMoodFromMeta(trackMeta);
  }, [backgroundHint, metaKey]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const MAX_COLS = 132;
    const MIN_FREQ = 28;
    const MAX_FREQ = 15500;
    let colCount = 64;
    let rowCount = 18;
    let cellSize = 8;
    let cssW = 480;
    let cssH = 112;
    const binStart = new Int32Array(MAX_COLS);
    const binEnd = new Int32Array(MAX_COLS);
    const tiltGain = new Float32Array(MAX_COLS);
    let lastBinCount = 0;
    let lastSampleRate = 0;
    const rebuildLogMap = (freqBinCount, sampleRate) => {
      if (freqBinCount <= 0 || sampleRate <= 0) return;
      lastBinCount = freqBinCount;
      lastSampleRate = sampleRate;
      const nyquist = sampleRate / 2;
      const safeMax = Math.min(MAX_FREQ, nyquist * 0.94);
      const logMin = Math.log10(MIN_FREQ);
      const logMax = Math.log10(safeMax);
      for (let i = 0; i < colCount; i++) {
        const t0 = i / colCount;
        const t1 = (i + 1) / colCount;
        const f0 = Math.pow(10, logMin + t0 * (logMax - logMin));
        const f1 = Math.pow(10, logMin + t1 * (logMax - logMin));
        const b0 = Math.max(0, Math.min(freqBinCount - 1, Math.floor(f0 / nyquist * freqBinCount)));
        const b1 = Math.max(b0, Math.min(freqBinCount - 1, Math.ceil(f1 / nyquist * freqBinCount)));
        binStart[i] = b0;
        binEnd[i] = b1;
        tiltGain[i] = 0.85 + Math.pow(t0, 0.7) * 1.3;
      }
    };
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      cssW = Math.max(parent.clientWidth, 1);
      cssH = Math.max(parent.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const targetCell = cssW < 420 ? 6.5 : cssW < 900 ? 7.5 : 8.5;
      colCount = Math.max(32, Math.min(MAX_COLS, Math.floor(cssW / targetCell)));
      cellSize = cssW / colCount;
      rowCount = Math.max(10, Math.min(24, Math.floor((cssH - 4) / (cellSize * 0.94))));
      if (lastBinCount > 0 && lastSampleRate > 0) {
        rebuildLogMap(lastBinCount, lastSampleRate);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    const colValues = new Float32Array(MAX_COLS).fill(0);
    const targetCols = new Float32Array(MAX_COLS).fill(0);
    const peakSpikes = new Float32Array(MAX_COLS).fill(0);
    const peakVel = new Float32Array(MAX_COLS).fill(0);
    let freqData = null;
    let timeData = null;
    let avgBass = 0.14;
    let prevBass = 0;
    let avgEnergy = 0.18;
    let beatPulse = 0;
    let vibCursor = MOOD_VIBGYOR_INDEX[metaMoodRef.current];
    let floorGlow = 0;
    let prevColCount = colCount;
    let detectedMood = metaMoodRef.current;
    let lastMoodCheck = 0;
    let lastFrameMs = performance.now();
    const startMs = lastFrameMs;
    let freePlayTime = 0;
    let chordPhase = 0;
    let rafId = 0;
    const draw = (nowMs) => {
      rafId = requestAnimationFrame(draw);
      const dt = Math.min(0.05, Math.max(4e-3, (nowMs - lastFrameMs) / 1e3));
      lastFrameMs = nowMs;
      const elapsed = (nowMs - startMs) / 1e3;
      const playing = isPlayingRef.current;
      const analyser = analyserRef.current;
      const useLiveAnalyser = Boolean(hasLiveAnalyserRef.current && analyser);
      const effectiveVol = isMutedRef.current ? 0 : Math.max(0, Math.min(1, volumeRef.current));
      const isAudible = playing && effectiveVol > 5e-3;
      const { isLight: isLightBg, hue: bgHue } = bgThemeRef.current;
      const cols = colCount;
      const rows = rowCount;
      if (cols !== prevColCount) {
        prevColCount = cols;
        if (analyser) {
          rebuildLogMap(analyser.frequencyBinCount, analyser.context.sampleRate);
        }
      }
      const sinceSync = Math.min(0.55, (nowMs - clockSyncRef.current.lastPerf) / 1e3);
      const songPos = progressRef.current > 0 ? clockSyncRef.current.lastProgress + sinceSync : 0;
      const songDur = durationRef.current;
      let outroFade = 1;
      if (songDur > 12 && songPos > 0) {
        const remaining = songDur - songPos;
        if (remaining <= 0) outroFade = 0;
        else if (remaining < 6) outroFade = Math.max(0, Math.pow(remaining / 6, 1.15));
      }
      const masterAmp = isAudible ? Math.pow(effectiveVol, 0.72) * outroFade : 0;
      let hasLiveAudio = false;
      let bassLevel = 0;
      let midLevel = 0;
      let trebleLevel = 0;
      let totalEnergy = 0;
      let transientBoost = 0;
      let spectralCentroid = 0.42;
      if (isAudible && useLiveAnalyser && analyser) {
        if (!freqData || freqData.length !== analyser.frequencyBinCount) {
          freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
          timeData = new Uint8Array(new ArrayBuffer(analyser.fftSize));
          rebuildLogMap(analyser.frequencyBinCount, analyser.context.sampleRate);
        } else if (lastBinCount !== analyser.frequencyBinCount || lastSampleRate !== analyser.context.sampleRate) {
          rebuildLogMap(analyser.frequencyBinCount, analyser.context.sampleRate);
        }
        analyser.getByteFrequencyData(freqData);
        if (timeData) {
          analyser.getByteTimeDomainData(timeData);
          let sumSq = 0;
          let peakAbs = 0;
          for (let i = 0; i < timeData.length; i++) {
            const v = (timeData[i] - 128) / 128;
            sumSq += v * v;
            const a = Math.abs(v);
            if (a > peakAbs) peakAbs = a;
          }
          const rms = Math.sqrt(sumSq / timeData.length);
          const crest = rms > 8e-3 ? peakAbs / rms : 1;
          transientBoost = Math.max(0, Math.min(1, (crest - 1.5) * 0.34));
        }
        const len = freqData.length;
        const nyquist = analyser.context.sampleRate / 2;
        const hzToBin = (hz) => Math.max(0, Math.min(len - 1, Math.round(hz / nyquist * len)));
        const bEnd = Math.max(2, hzToBin(140));
        const mEnd = Math.max(bEnd + 4, hzToBin(2800));
        let bSum = 0, mSum = 0, tSum = 0;
        let weightedFreq = 0, magSum = 0;
        for (let k = 0; k < len; k++) {
          const val = freqData[k];
          if (k < bEnd) bSum += val;
          else if (k < mEnd) mSum += val;
          else tSum += val;
          if (val > 5) {
            weightedFreq += val * (k / len);
            magSum += val;
          }
        }
        bassLevel = Math.min(1, bSum / (Math.max(1, bEnd) * 255) * 1.25);
        midLevel = Math.min(1, mSum / (Math.max(1, mEnd - bEnd) * 255) * 1.3);
        trebleLevel = Math.min(1, tSum / (Math.max(1, len - mEnd) * 255) * 1.4);
        totalEnergy = bassLevel * 0.45 + midLevel * 0.35 + trebleLevel * 0.2;
        spectralCentroid = magSum > 0 ? Math.min(1, weightedFreq / magSum * 2.4) : 0.42;
        hasLiveAudio = true;
      }
      if (isAudible && hasLiveAudio && totalEnergy > 0.04 && elapsed - lastMoodCheck > 1) {
        lastMoodCheck = elapsed;
        avgEnergy = avgEnergy * 0.7 + totalEnergy * 0.3;
        let nextMood = metaMoodRef.current;
        if (avgEnergy > 0.46 && bassLevel > 0.48) nextMood = "party";
        else if (avgEnergy < 0.18 && bassLevel < 0.22) {
          nextMood = metaMoodRef.current === "sad" ? "sad" : "calm";
        }
        detectedMood = nextMood;
      } else if (!hasLiveAudio && detectedMood !== metaMoodRef.current) {
        detectedMood = metaMoodRef.current;
      }
      const moodSpec = MOOD_CONFIGS[detectedMood];
      const { hue, hueSpread, shiftOnBeat, saturation, bpm, drive, kickPattern, snarePattern, hatPattern, melodySpeed, swing } = moodSpec;
      if (masterAmp <= 5e-3) {
        targetCols.fill(0, 0, cols);
      } else if (useLiveAnalyser && freqData) {
        const bassSpike = Math.max(0, bassLevel - avgBass * 1.04);
        const beatLift = Math.min(0.28, bassSpike * 1.6 + transientBoost * 0.16);
        const presence = Math.min(1, totalEnergy * 4.5);
        for (let i = 0; i < cols; i++) {
          const b0 = binStart[i];
          const b1 = binEnd[i];
          let peak = 0;
          let sum = 0;
          let n = 0;
          for (let bin = b0; bin <= b1; bin++) {
            const val = (freqData[bin] || 0) / 255;
            if (val > peak) peak = val;
            sum += val;
            n++;
          }
          const avg = n > 0 ? sum / n : 0;
          const raw = (peak * 0.78 + avg * 0.22) * tiltGain[i];
          if (raw < 0.015) {
            targetCols[i] = 0;
          } else {
            const spiked = (Math.pow(raw, 0.76) * 1.15 + beatLift * (1 - i / cols * 0.45)) * presence * outroFade;
            targetCols[i] = Math.min(1, Math.max(0, spiked));
          }
        }
      } else {
        freePlayTime += dt;
        const songT = progressRef.current > 0 ? songPos : freePlayTime;
        const beatPos = songT * bpm / 60;
        const measureIdx = Math.floor(beatPos / 4);
        const step8 = Math.floor(beatPos * 2) % 8;
        const step16Raw = beatPos * 4;
        const step16 = Math.floor(step16Raw) % 16;
        const beatFrac8 = beatPos * 2 % 1;
        const beatFrac16 = step16Raw % 1;
        const swungFrac8 = step8 % 2 === 1 ? Math.max(0, beatFrac8 - swing) : beatFrac8;
        const beatBounceWave = Math.pow(Math.max(0, Math.sin(beatPos * Math.PI)), 1.6);
        const sectionWave = 0.74 + 0.26 * Math.sin(measureIdx * 0.45 + 0.5);
        const dropBoost = measureIdx % 8 === 0 || measureIdx % 8 === 4 ? 1.16 : 1;
        const energyEnv = Math.min(1.22, sectionWave * dropBoost * drive) * masterAmp;
        const kWeight = kickPattern[step8] * (0.85 + 0.15 * hash(measureIdx * 3.7 + step8));
        const kick = (Math.exp(-swungFrac8 * 4.5) * 0.8 + beatBounceWave * 0.3) * kWeight * energyEnv;
        const sWeight = snarePattern[step8] * (0.84 + 0.16 * hash(measureIdx * 5.1 + step8 * 1.9));
        const snare = Math.exp(-swungFrac8 * 5.8) * sWeight * energyEnv;
        const hWeight = hatPattern[step16] * (0.72 + 0.28 * hash(measureIdx * 7.3 + step16 * 2.1));
        const hat = Math.exp(-beatFrac16 * 8) * hWeight * energyEnv;
        chordPhase += dt * melodySpeed;
        const pitchCenter = 0.48 + 0.25 * Math.sin(songT * 0.95 * melodySpeed);
        spectralCentroid = Math.max(0, Math.min(1, pitchCenter + (hat - kick) * 0.22));
        bassLevel = Math.min(1, kick * 0.92);
        midLevel = Math.min(1, snare * 0.68 + (0.36 + 0.34 * Math.abs(Math.sin(beatPos * 0.9))) * energyEnv * 0.55);
        trebleLevel = Math.min(1, hat * 0.8 + snare * 0.3);
        const baseEnv = 0.15 * energyEnv;
        for (let i = 0; i < cols; i++) {
          const f = i / Math.max(1, cols - 1);
          const colWave = 0.62 + 0.38 * Math.sin(i * 1.85 + songT * 4.8);
          const clusterA = Math.pow(Math.abs(Math.sin(f * Math.PI * 5.2 - chordPhase * 0.65 + Math.sin(songT * 0.5))), 4.5);
          const clusterB = Math.pow(Math.abs(Math.sin(f * Math.PI * 9 + chordPhase * 0.95)), 6);
          const bassPeak = Math.exp(-Math.pow((f - 0.14) / 0.16, 2)) * kick * (0.55 + 0.45 * colWave);
          const midPeak = Math.exp(-Math.pow((f - pitchCenter) / 0.22, 2)) * (snare * 0.72 + clusterA * 0.8 * energyEnv);
          const highPeak = Math.pow(f, 0.72) * (hat * 0.62 + clusterB * 0.76 * energyEnv) * (0.62 + 0.38 * Math.cos(i * 2.3 - songT * 6));
          const spike = baseEnv * (0.58 + 0.42 * Math.sin(i * 1.15 - songT * 3)) + bassPeak * 0.96 + midPeak * 0.82 + highPeak * 0.88 + clusterA * 0.46 * energyEnv + clusterB * 0.34 * energyEnv;
          targetCols[i] = Math.min(0.98, Math.max(0, spike));
        }
      }
      if (masterAmp > 5e-3) {
        const bassRise = bassLevel - prevBass;
        prevBass = bassLevel;
        avgBass = avgBass * 0.88 + bassLevel * 0.12;
        const onset = Math.max(0, (bassLevel - avgBass * 1.05) * 3.8 + bassRise * 2.6);
        const instantPulse = Math.min(1, onset);
        beatPulse = instantPulse > beatPulse ? instantPulse : beatPulse * Math.pow(0.05, dt);
        const beatStepSpeed = 0.022 + beatPulse * 0.055 + Math.max(0, totalEnergy - 0.15) * 0.03;
        vibCursor = (vibCursor + dt * beatStepSpeed) % VIBGYOR_HUES.length;
        const targetGlow = Math.min(1, Math.max(beatPulse * masterAmp, (bassLevel * 0.72 + midLevel * 0.38 + trebleLevel * 0.18) * masterAmp));
        floorGlow += (targetGlow - floorGlow) * (targetGlow > floorGlow ? 0.42 : 0.14);
      } else {
        prevBass = 0;
        beatPulse = 0;
        floorGlow += (0 - floorGlow) * 0.2;
      }
      const vibBaseIdx = vibCursor + (spectralCentroid - 0.45) * 0.18;
      const baseHue = harmonizeVibgyorIndex(vibBaseIdx, bgHue, isLightBg);
      const sat = isLightBg ? Math.min(0.76, saturation * 0.85) : Math.min(0.8, saturation * 0.88);
      ctx.clearRect(0, 0, cssW, cssH);
      const bottomPad = 2;
      const rowStep = (cssH - bottomPad - 2) / rows;
      const baseY = cssH - bottomPad;
      const maxDotR = Math.min(cellSize, rowStep) * 0.45;
      const centerColor = hslToRgb(baseHue, sat, isLightBg ? 0.36 : 0.68);
      if (floorGlow > 0.02) {
        const hazeH = Math.max(16, cssH * (0.48 + beatPulse * 0.2));
        const hazeGrad = ctx.createLinearGradient(0, baseY - hazeH, 0, baseY);
        hazeGrad.addColorStop(0, rgba(centerColor, 0));
        hazeGrad.addColorStop(0.68, rgba(centerColor, (isLightBg ? 0.1 : 0.2) * floorGlow));
        hazeGrad.addColorStop(1, rgba(centerColor, (isLightBg ? 0.2 : 0.44) * floorGlow));
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, baseY - hazeH, cssW, hazeH);
      }
      const bgDotColor = isLightBg ? "rgba(15,23,42,0.065)" : "rgba(255,255,255,0.055)";
      const bgDotR = Math.max(0.75, maxDotR * 0.22);
      const attackK = 1 - Math.exp(-28 * dt);
      const releaseK = 1 - Math.exp(-(masterAmp > 0.01 ? 10 : 7) * dt);
      for (let i = 0; i < cols; i++) {
        const target = targetCols[i];
        const cur = colValues[i];
        colValues[i] = target > cur ? cur + (target - cur) * attackK : Math.max(0, cur + (target - cur) * releaseK);
        if (colValues[i] >= peakSpikes[i]) {
          peakSpikes[i] = colValues[i];
          peakVel[i] = -0.05;
        } else {
          peakVel[i] += dt * 0.72;
          peakSpikes[i] = Math.max(colValues[i], peakSpikes[i] - Math.max(0, peakVel[i]) * dt);
        }
        const f = i / Math.max(1, cols - 1);
        const cx = (i + 0.5) * cellSize;
        const val = colValues[i];
        const litRowsFloat = val * rows;
        const edgeDist = Math.abs(f - 0.5) * 2;
        const colVibIdx = vibBaseIdx + (f - 0.5) * 1.15;
        const colHue = harmonizeVibgyorIndex(colVibIdx, bgHue, isLightBg);
        const centerBoost = (1 - edgeDist * 0.6) * (isLightBg ? -0.04 : 0.14);
        for (let r = 0; r < rows; r++) {
          const cy = baseY - (r + 0.5) * rowStep;
          const rowNorm = r / Math.max(1, rows - 1);
          const coverage = Math.max(0, Math.min(1, litRowsFloat - r));
          if (coverage <= 0.01) {
            ctx.fillStyle = bgDotColor;
            ctx.beginPath();
            ctx.arc(cx, cy, bgDotR, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          const distFromPeak = litRowsFloat - r;
          const tipTaper = Math.min(1, Math.max(0.2, distFromPeak / Math.max(2.2, rows * 0.28)));
          const heightScale = Math.max(0.24, 1 - Math.pow(rowNorm, 1.32) * 0.72);
          const beatPop = 1 + beatPulse * 0.09 * (1 - rowNorm * 0.5);
          const smoothScale = 0.28 + 0.72 * Math.sqrt(coverage);
          const dotR = Math.max(0.85, Math.min(maxDotR * 1.03, maxDotR * tipTaper * heightScale * beatPop * smoothScale));
          const lum = isLightBg ? Math.max(0.24, Math.min(0.48, 0.44 - rowNorm * 0.14 + centerBoost * 0.4)) : Math.max(0.46, Math.min(0.92, 0.68 - rowNorm * 0.17 + (1 - rowNorm) * centerBoost + beatPulse * 0.09));
          const dotColor = hslToRgb(colHue, sat, lum);
          const alpha = Math.min(1, (isLightBg ? 0.9 : 0.96) * coverage * (0.45 + 0.55 * tipTaper));
          ctx.fillStyle = rgba(dotColor, alpha);
          ctx.beginPath();
          ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
        if (peakSpikes[i] > 0.08) {
          const peakY = Math.max(2, baseY - peakSpikes[i] * (rows * rowStep));
          const sparkColor = hslToRgb(colHue, sat, isLightBg ? 0.3 : 0.86);
          ctx.fillStyle = rgba(sparkColor, Math.min(0.95, 0.35 + peakSpikes[i] * 0.6));
          ctx.beginPath();
          ctx.arc(cx, peakY, Math.max(1, maxDotR * 0.29), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const leftRgb = hslToRgb(harmonizeVibgyorIndex(vibBaseIdx - 0.55, bgHue, isLightBg), sat, isLightBg ? 0.38 : 0.62);
      const midRgb = hslToRgb(baseHue, sat, isLightBg ? 0.32 : 0.82);
      const rightRgb = hslToRgb(harmonizeVibgyorIndex(vibBaseIdx + 0.55, bgHue, isLightBg), sat, isLightBg ? 0.38 : 0.62);
      const lineGrad = ctx.createLinearGradient(0, baseY, cssW, baseY);
      const lineAlpha = masterAmp > 0.01 ? 0.5 + floorGlow * 0.45 : isLightBg ? 0.16 : 0.22;
      lineGrad.addColorStop(0, rgba(leftRgb, lineAlpha * 0.72));
      lineGrad.addColorStop(0.5, rgba(midRgb, lineAlpha));
      lineGrad.addColorStop(1, rgba(rightRgb, lineAlpha * 0.72));
      ctx.fillStyle = lineGrad;
      ctx.fillRect(0, baseY - 1, cssW, masterAmp > 0.01 && beatPulse > 0.28 ? 2 : 1.5);
    };
    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className,
      style: { pointerEvents: "none" },
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "canvas",
        {
          ref: canvasRef,
          style: { display: "block", width: "100%", height: "100%" }
        }
      )
    }
  );
}
const GRADIENTS = [
  ["from-violet-400", "to-violet-600", false],
  // V — Violet (soft-dark mix)
  ["from-indigo-400", "to-indigo-600", false],
  // I — Indigo (faded-mid)
  ["from-sky-300", "to-blue-500", true],
  // B — Blue (light sky)
  ["from-emerald-300", "to-green-500", true],
  // G — Green (light faded)
  ["from-yellow-200", "to-amber-400", true],
  // Y — Yellow (light)
  ["from-orange-300", "to-orange-500", true],
  // O — Orange (light-mid)
  ["from-rose-400", "to-red-600", false]
  // R — Red (soft-dark mix)
];
function getGrad(key) {
  if (typeof key === "number") {
    return GRADIENTS[(key % GRADIENTS.length + GRADIENTS.length) % GRADIENTS.length];
  }
  return GRADIENTS[key.charCodeAt(0) % GRADIENTS.length];
}
function getSongThumb(song) {
  if (song.coverUrl) return song.coverUrl;
  const ytId = song.youtubeId || (song.url ? extractYouTubeId(song.url) : null);
  return ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : null;
}
function getPlaylistCover(playlist) {
  if (!playlist) return null;
  if (playlist.coverUrl) return playlist.coverUrl;
  for (const s of playlist.songs) {
    const t = getSongThumb(s);
    if (t) return t;
  }
  return null;
}
function resizeImageToDataUrl(file, maxSize = 360) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
function formatTime(s) {
  if (!isFinite(s) || s <= 0) return "—";
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
}
function extractYouTubeId(url) {
  const patterns = [
    /[?&]v=([^&#]+)/,
    /youtu\.be\/([^?#]+)/,
    /youtube\.com\/embed\/([^?#]+)/,
    /youtube\.com\/shorts\/([^?#]+)/
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}
function extractYouTubePlaylistId(url) {
  const m = url.match(/[?&]list=([^&#]+)/);
  return m ? m[1] : null;
}
function ThreeDotMenu({ children }) {
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center shrink-0", ref, onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(!open), className: "p-1 text-muted-foreground hover:text-foreground outline-none transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { className: "h-4 w-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0, scale: 0.95, y: -5 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.95, y: -5 }, transition: { duration: 0.1 }, className: "absolute left-0 top-full mt-1 w-44 bg-card border border-border rounded-md shadow-xl z-[300] py-1 flex flex-col", children }) })
  ] });
}
function MenuItem({ icon: Icon, label, onClick, shortcut, destructive }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: (e) => {
    onClick(e);
  }, className: `w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors hover:bg-muted ${destructive ? "text-destructive hover:text-destructive" : "text-foreground"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
    ] }),
    shortcut && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground tracking-widest", children: shortcut })
  ] });
}
function EditSongModal({
  playlistId,
  song,
  onClose
}) {
  const { updateSong } = useMusicContext();
  const [title, setTitle] = reactExports.useState(song.title);
  const [artist, setArtist] = reactExports.useState(song.artist);
  const [description, setDescription] = reactExports.useState(song.description || "");
  const [tags, setTags] = reactExports.useState(song.tags || []);
  const [tagInput, setTagInput] = reactExports.useState("");
  const addTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/,/g, "");
    if (t && !tags.includes(t)) setTags((p) => [...p, t]);
    setTagInput("");
  };
  const handleSave = () => {
    updateSong(playlistId, song.id, {
      title: title.trim() || song.title,
      artist: artist.trim() || song.artist,
      description: description.trim() || void 0,
      tags: tags.length ? tags : void 0
    });
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "bg-card border border-border rounded-xl p-6 w-full max-w-md shadow-2xl",
          initial: { scale: 0.95, y: 20 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.95, y: 20 },
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: "Edit Song Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "text-muted-foreground hover:text-foreground transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground mb-1.5 block font-medium uppercase tracking-wide", children: "Title" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    autoFocus: true,
                    value: title,
                    onChange: (e) => setTitle(e.target.value),
                    className: "w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-[#1DB954]/50 transition-all"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground mb-1.5 block font-medium uppercase tracking-wide", children: "Artist" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: artist,
                    onChange: (e) => setArtist(e.target.value),
                    className: "w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-[#1DB954]/50 transition-all"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground mb-1.5 block font-medium uppercase tracking-wide", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    rows: 2,
                    placeholder: "Add a description…",
                    className: "w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none focus:ring-2 focus:ring-[#1DB954]/50 transition-all"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground mb-1.5 block font-medium uppercase tracking-wide", children: "Tags" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mb-2 min-h-[24px]", children: tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 px-2 py-0.5 bg-[#1DB954]/20 text-[#1DB954] text-xs rounded-full", children: [
                  "#",
                  t,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTags((p) => p.filter((x) => x !== t)), className: "hover:text-red-400 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-2.5 w-2.5" }) })
                ] }, t)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      value: tagInput,
                      onChange: (e) => setTagInput(e.target.value),
                      onKeyDown: (e) => (e.key === "Enter" || e.key === ",") && (e.preventDefault(), addTag()),
                      placeholder: "Add tag — press Enter",
                      className: "flex-1 px-3 py-2 bg-muted border border-border rounded-lg text-xs text-foreground placeholder:text-muted-foreground outline-none"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      onClick: addTag,
                      className: "px-3 py-2 bg-muted hover:bg-accent border border-border rounded-lg text-xs text-foreground transition-colors",
                      children: "Add"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6 justify-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: onClose,
                  className: "px-5 py-2 border border-border text-muted-foreground hover:text-foreground rounded-full text-sm transition-colors",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: handleSave,
                  className: "px-5 py-2 bg-[#1DB954] text-black font-bold rounded-full text-sm hover:bg-[#1ed760] transition-colors",
                  children: "Save"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function BlurImage({ src, alt, className }) {
  const [loaded, setLoaded] = reactExports.useState(false);
  const [hasError, setHasError] = reactExports.useState(false);
  const [errorIndex, setErrorIndex] = reactExports.useState(0);
  reactExports.useEffect(() => {
    setLoaded(false);
    setHasError(false);
    setErrorIndex(0);
  }, [src]);
  const ytIdMatch = src ? src.match(/\/vi\/([a-zA-Z0-9_-]{11})\//) : null;
  const ytId = ytIdMatch ? ytIdMatch[1] : null;
  const fallbacks = ytId ? [
    `https://i.ytimg.com/vi/${ytId}/hq720.jpg`,
    `https://img.youtube.com/vi/${ytId}/hq720.jpg`,
    `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
    `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${ytId}/mqdefault.jpg`,
    `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`,
    `https://img.youtube.com/vi/${ytId}/0.jpg`
  ] : src ? [src] : [];
  const currentSrc = fallbacks[errorIndex] || "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative w-full h-full bg-muted/60 flex items-center justify-center overflow-hidden rounded ${className || ""}`, children: [
    !hasError && currentSrc ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: currentSrc,
        alt: "",
        referrerPolicy: "no-referrer",
        loading: "lazy",
        className: `w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`,
        onLoad: () => setLoaded(true),
        onError: () => {
          if (errorIndex + 1 < fallbacks.length) {
            setErrorIndex((prev) => prev + 1);
          } else {
            setHasError(true);
            setLoaded(true);
          }
        }
      }
    ) : null,
    (!loaded || hasError || !currentSrc) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-muted/90 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "w-5 h-5 opacity-40 text-muted-foreground" }) })
  ] });
}
function YouTubeSearchModal({
  playlistId,
  onClose,
  onSongAdded
}) {
  const { addSongToPlaylist, playlists, playSong } = useMusicContext();
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [results, setResults] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [currentPage, setCurrentPage] = reactExports.useState(1);
  const itemsPerPage = 10;
  const currentPlaylist = playlists.find((p) => p.id === playlistId);
  const localResults = reactExports.useMemo(() => {
    if (!searchQuery.trim() || !currentPlaylist) return [];
    const q = searchQuery.toLowerCase();
    return currentPlaylist.songs.filter(
      (s) => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.description?.toLowerCase().includes(q) || s.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery, currentPlaylist]);
  const handleSearch = async () => {
    const raw = searchQuery.trim();
    if (!raw) return;
    setLoading(true);
    setError("");
    setResults([]);
    setCurrentPage(1);
    const isYtUrl = raw.includes("youtube.com") || raw.includes("youtu.be");
    if (isYtUrl) {
      const ytPlaylistId = extractYouTubePlaylistId(raw);
      const ytId = extractYouTubeId(raw);
      if (ytPlaylistId && !ytPlaylistId.startsWith("RD") && !ytPlaylistId.startsWith("LL") && !ytPlaylistId.startsWith("WL")) {
        try {
          let tracks = [];
          try {
            const res = await fetch(`/api/media-info?url=${encodeURIComponent(raw)}`);
            if (res.ok) {
              const data = await res.json();
              if (data.type === "playlist" && Array.isArray(data.tracks)) {
                tracks = data.tracks.map((t) => ({
                  videoId: t.youtubeId || t.videoId,
                  title: t.title,
                  author: t.artist || t.author || "YouTube",
                  length_seconds: t.duration || t.length_seconds || 0,
                  thumbnail: t.thumbnail || `https://img.youtube.com/vi/${t.youtubeId || t.videoId}/mqdefault.jpg`
                }));
              }
            }
          } catch (e) {
          }
          if (tracks.length === 0) {
            try {
              const clientResult = await fetchPlaylistClientSide(ytPlaylistId);
              tracks = clientResult.tracks.map((t) => ({
                videoId: t.youtubeId,
                title: t.title,
                author: t.artist,
                length_seconds: t.duration,
                thumbnail: t.thumbnail
              }));
            } catch (clientErr) {
              console.error("Client-side fallback extraction failed", clientErr);
            }
          }
          if (tracks.length > 0) {
            setResults(tracks);
            setLoading(false);
            return;
          }
        } catch (err) {
        }
      }
      if (ytId) {
        try {
          const trackMeta = await fetchVideoMetadataClientSide(ytId);
          setResults([{
            videoId: ytId,
            title: trackMeta.title,
            author: trackMeta.artist,
            length_seconds: trackMeta.duration,
            thumbnail: trackMeta.thumbnail
          }]);
        } catch (err) {
          setResults([{
            videoId: ytId,
            title: "YouTube Video",
            author: "YouTube",
            length_seconds: 0,
            thumbnail: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
          }]);
        } finally {
          setLoading(false);
        }
        return;
      } else if (ytPlaylistId) {
        try {
          const clientResult = await fetchPlaylistClientSide(ytPlaylistId);
          const tracks = clientResult.tracks.map((t) => ({
            videoId: t.youtubeId,
            title: t.title,
            author: t.artist,
            length_seconds: t.duration,
            thumbnail: t.thumbnail
          }));
          if (tracks.length === 0) throw new Error("No tracks found in playlist or playlist is private.");
          setResults(tracks);
        } catch (err) {
          setError(err.message || "Failed to load playlist.");
        } finally {
          setLoading(false);
        }
        return;
      }
    }
    try {
      const searchResults = await searchYouTubeVideos(raw);
      if (searchResults && searchResults.length > 0) {
        setResults(searchResults.slice(0, 50));
      } else {
        setError("No results found. Try a different search term.");
      }
    } catch (err) {
      setError("Search failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const handleAddSong = (result) => {
    const song = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      title: result.title,
      artist: result.author,
      youtubeId: result.videoId,
      url: `https://www.youtube.com/watch?v=${result.videoId}`,
      coverUrl: result.thumbnail,
      duration: result.length_seconds
    };
    addSongToPlaylist(playlistId, song);
    onSongAdded?.(song);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "bg-card border border-border rounded-xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col",
          initial: { scale: 0.95, y: 20 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.95, y: 20 },
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 md:p-6 border-b border-border flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "h-5 w-5 text-red-500" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: "Search YouTube" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "text-muted-foreground hover:text-foreground transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 border-b border-border flex-shrink-0 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "Search for songs, albums, artists...",
                    value: searchQuery,
                    onChange: (e) => setSearchQuery(e.target.value),
                    onKeyDown: (e) => e.key === "Enter" && handleSearch(),
                    autoFocus: true,
                    className: "flex-1 px-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-[#1DB954]/50"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: handleSearch,
                    disabled: loading || !searchQuery.trim(),
                    className: "px-4 py-2 bg-[#1DB954] text-black font-semibold rounded-lg hover:bg-[#1ed760] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2",
                    children: [
                      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Search" })
                    ]
                  }
                )
              ] }),
              error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-400", children: error }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Showing up to 50 results" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 md:p-6 flex flex-col", children: [
              results.length === 0 && localResults.length === 0 && !loading && searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No results. Try searching for something else." })
              ] }),
              results.length === 0 && localResults.length === 0 && !loading && !searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Enter a search term above to find songs" })
              ] }),
              localResults.length > 0 && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-bold text-[#1DB954] uppercase tracking-widest mb-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "h-4 w-4" }),
                  ' In "',
                  currentPlaylist?.name,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: localResults.map((song) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    className: "group flex items-center gap-3 p-3 rounded-lg border border-[#1DB954]/20 bg-[#1DB954]/5 hover:bg-[#1DB954]/10 transition-colors cursor-pointer",
                    onClick: () => {
                      playSong(song, playlistId);
                      onClose();
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 md:w-14 md:h-14 rounded flex-shrink-0 overflow-hidden bg-black/20", children: song.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: song.coverUrl, className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-full h-full p-3 text-[#1DB954]/50" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate group-hover:text-[#1DB954] transition-colors", children: song.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: song.artist })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "p-2 bg-[#1DB954] hover:bg-[#1ed760] text-black rounded-full transition-colors flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 ml-0.5" }) })
                    ]
                  },
                  song.id
                )) })
              ] }),
              localResults.length > 0 && results.length > 0 && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-bold text-red-500 uppercase tracking-widest mb-3 flex items-center gap-2 pt-4 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "h-4 w-4" }),
                " YouTube Results"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 md:space-y-3 flex-1", children: results.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((result) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  className: "group flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer",
                  onClick: () => handleAddSong(result),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 md:w-20 md:h-20 rounded flex-shrink-0 overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      BlurImage,
                      {
                        src: result.thumbnail,
                        alt: result.title,
                        className: "w-full h-full object-cover"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate group-hover:text-[#1DB954] transition-colors", children: result.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: result.author }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60 mt-1", children: [
                        Math.floor(result.length_seconds / 60),
                        ":",
                        String(result.length_seconds % 60).padStart(2, "0")
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          handleAddSong(result);
                        },
                        className: "px-3 py-2 bg-[#1DB954]/10 hover:bg-[#1DB954]/20 text-[#1DB954] rounded-lg text-xs font-semibold transition-colors flex-shrink-0 flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add" })
                        ]
                      }
                    )
                  ]
                },
                result.videoId
              )) }),
              Math.ceil(results.length / itemsPerPage) > 1 && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-4 mt-2 border-t border-border shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: () => setCurrentPage((p) => Math.max(1, p - 1)),
                    disabled: currentPage === 1,
                    className: "text-xs",
                    children: "Previous"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-medium", children: [
                  "Page ",
                  currentPage,
                  " of ",
                  Math.ceil(results.length / itemsPerPage)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: () => setCurrentPage((p) => Math.min(Math.ceil(results.length / itemsPerPage), p + 1)),
                    disabled: currentPage === Math.ceil(results.length / itemsPerPage),
                    className: "text-xs",
                    children: "Next"
                  }
                )
              ] }),
              loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-[#1DB954]" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3", children: "Searching..." })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function AddSongModal({
  playlistId,
  onClose,
  onSongAdded,
  onPlaylistCreated
}) {
  const { addSongToPlaylist, addLocalSongToPlaylist, addPlaylistWithSongs, playlists } = useMusicContext();
  const [tab, setTab] = reactExports.useState("file");
  const fileRef = reactExports.useRef(null);
  const [url, setUrl] = reactExports.useState("");
  const [title, setTitle] = reactExports.useState("");
  const [artist, setArtist] = reactExports.useState("");
  const [streamInput, setStreamInput] = reactExports.useState("");
  const [fetchState, setFetchState] = reactExports.useState("idle");
  const [fetchError, setFetchError] = reactExports.useState("");
  const [mediaResult, setMediaResult] = reactExports.useState(null);
  const [importing, setImporting] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const completeFetch = (result) => {
    setProgress(100);
    setTimeout(() => {
      setMediaResult(result);
      setFetchState("done");
    }, 450);
  };
  const failFetch = (errMsg) => {
    setProgress(0);
    setFetchError(errMsg);
    setFetchState("error");
  };
  reactExports.useEffect(() => {
    let timer;
    if (fetchState === "loading") {
      setProgress(5);
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) return prev;
          if (prev < 30) return prev + 6;
          if (prev < 60) return prev + 2.5;
          if (prev < 80) return prev + 1;
          if (prev < 90) return prev + 0.4;
          return prev + 0.1;
        });
      }, 100);
    } else if (fetchState !== "done") {
      setProgress(0);
    }
    return () => clearInterval(timer);
  }, [fetchState]);
  const currentPlaylistName = playlists.find((p) => p.id === playlistId)?.name ?? "playlist";
  const handleFile = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let firstSong = null;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const blobUrl = URL.createObjectURL(file);
      const parts = file.name.replace(/\.[^/.]+$/, "").split(" - ");
      const id = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const song = {
        id,
        title: parts[1]?.trim() || parts[0]?.trim() || file.name,
        artist: parts[0]?.trim() || "Unknown Artist",
        url: blobUrl,
        isLocal: true,
        idbKey: `music_${id}`
      };
      await addLocalSongToPlaylist(playlistId, song, await file.arrayBuffer());
      if (i === 0) firstSong = song;
    }
    onClose();
    if (firstSong) onSongAdded?.(firstSong, playlistId);
  };
  const handleUrl = () => {
    if (!url.trim()) return;
    const song = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      title: title || url.split("/").pop() || "Unknown",
      artist: artist || "Unknown Artist",
      url: url.trim()
    };
    addSongToPlaylist(playlistId, song);
    onClose();
    onSongAdded?.(song, playlistId);
  };
  const handleFetchStream = async () => {
    const raw = streamInput.trim();
    if (!raw) return;
    setFetchState("loading");
    setFetchError("");
    setMediaResult(null);
    setProgress(5);
    try {
      const res = await fetch(`/api/media-info?url=${encodeURIComponent(raw)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to fetch media info");
      completeFetch(json);
      return;
    } catch {
    }
    try {
      const fetchHtml = async (targetUrl) => {
        try {
          const controller2 = new AbortController();
          const timeout2 = setTimeout(() => controller2.abort(), 8e3);
          const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`, { signal: controller2.signal });
          clearTimeout(timeout2);
          if (res.ok) {
            const data = await res.json();
            if (data.contents) return data.contents;
          }
        } catch (e) {
        }
        try {
          const controller2 = new AbortController();
          const timeout2 = setTimeout(() => controller2.abort(), 8e3);
          const res = await fetch(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`, { signal: controller2.signal });
          clearTimeout(timeout2);
          if (res.ok) return await res.text();
        } catch (e) {
        }
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8e3);
        const res2 = await fetch(`https://corsproxy.io/?${encodeURIComponent(targetUrl)}`, { signal: controller.signal });
        clearTimeout(timeout);
        if (!res2.ok) throw new Error("Failed to fetch proxy");
        return await res2.text();
      };
      const ytId = extractYouTubeId(raw);
      const ytPlaylistId = extractYouTubePlaylistId(raw);
      const spotifyInfo = (() => {
        const m = raw.match(/open\.spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
        return m ? { type: m[1], id: m[2] } : null;
      })();
      if (ytPlaylistId && !ytPlaylistId.startsWith("RD") && !ytPlaylistId.startsWith("LL") && !ytPlaylistId.startsWith("WL") && !raw.includes("watch?v=")) {
        try {
          const clientResult = await fetchPlaylistClientSide(ytPlaylistId);
          const formattedTracks = clientResult.tracks.map((t) => ({
            type: "track",
            title: t.title,
            artist: t.artist,
            thumbnail: t.thumbnail,
            duration: t.duration,
            streamUrl: t.streamUrl,
            youtubeId: t.youtubeId
          }));
          completeFetch({
            type: "playlist",
            name: clientResult.name,
            thumbnail: formattedTracks[0]?.thumbnail || "",
            trackCount: formattedTracks.length,
            tracks: formattedTracks
          });
          return;
        } catch (err) {
          if (!ytId) {
            throw new Error(`YouTube Playlist Error: ${err.message}`);
          }
        }
      }
      if (ytId) {
        try {
          const trackMeta = await fetchVideoMetadataClientSide(ytId);
          completeFetch({
            type: "track",
            title: trackMeta.title,
            artist: trackMeta.artist,
            thumbnail: trackMeta.thumbnail,
            duration: trackMeta.duration,
            streamUrl: trackMeta.streamUrl,
            youtubeId: ytId
          });
          return;
        } catch (e) {
          throw new Error("Could not fetch YouTube video info.");
        }
      } else if (ytPlaylistId) {
        try {
          const clientResult = await fetchPlaylistClientSide(ytPlaylistId);
          const formattedTracks = clientResult.tracks.map((t) => ({
            type: "track",
            title: t.title,
            artist: t.artist,
            thumbnail: t.thumbnail,
            duration: t.duration,
            streamUrl: t.streamUrl,
            youtubeId: t.youtubeId
          }));
          completeFetch({
            type: "playlist",
            name: clientResult.name,
            thumbnail: formattedTracks[0]?.thumbnail || "",
            trackCount: formattedTracks.length,
            tracks: formattedTracks
          });
          return;
        } catch (err) {
          throw new Error(`YouTube Playlist Error: ${err.message}`);
        }
      } else if (spotifyInfo) {
        let isPlaylist2 = spotifyInfo.type === "playlist" || spotifyInfo.type === "album";
        let token = "";
        let playlistName = `Spotify ${spotifyInfo.type}`;
        const tokenStrategies = [
          () => fetchHtml("https://open.spotify.com/get_access_token?reason=transport&productType=embed"),
          () => fetch("https://open.spotify.com/get_access_token?reason=transport&productType=embed").then((r) => r.text()),
          () => fetchHtml("https://open.spotify.com").then((html) => {
            const tokenMatch = html.match(/"accessToken":"([^"]+)"/) || html.match(/"accessToken": "([^"]+)"/);
            if (tokenMatch?.[1]) return JSON.stringify({ accessToken: tokenMatch[1] });
            throw new Error("Token not found");
          })
        ];
        try {
          const tokenHtml = await Promise.any(tokenStrategies.map((s) => s()));
          const tokenData = JSON.parse(tokenHtml);
          token = tokenData.accessToken;
        } catch (e) {
        }
        if (isPlaylist2) {
          let data = null;
          if (token) {
            try {
              const apiUrl = spotifyInfo.type === "playlist" ? `https://api.spotify.com/v1/playlists/${spotifyInfo.id}` : `https://api.spotify.com/v1/albums/${spotifyInfo.id}`;
              const plRes = await fetch(apiUrl, { headers: { "Authorization": `Bearer ${token}` } });
              if (plRes.ok) data = await plRes.json();
            } catch (e) {
              console.error("Failed to fetch Spotify API:", e);
            }
          }
          const tracks = [];
          if (data) {
            const items = spotifyInfo.type === "playlist" ? data.tracks.items : data.tracks.items;
            for (const item of items) {
              const track = spotifyInfo.type === "playlist" ? item.track : item;
              if (!track) continue;
              tracks.push({
                type: "track",
                title: track.name,
                artist: track.artists.map((a) => a.name).join(", "),
                thumbnail: track.album?.images?.[0]?.url || data.images?.[0]?.url,
                duration: Math.floor(track.duration_ms / 1e3),
                streamUrl: `ytsearch:${track.name} ${track.artists[0]?.name} audio`
              });
            }
          } else {
            throw new Error(`Could not fetch Spotify ${spotifyInfo.type}. Please try again or add tracks individually.`);
          }
          if (tracks.length === 0) throw new Error(`Spotify ${spotifyInfo.type} is empty or unavailable.`);
          completeFetch({
            type: "playlist",
            name: data?.name || playlistName,
            thumbnail: data?.images?.[0]?.url || tracks.find((t) => t.thumbnail)?.thumbnail,
            trackCount: tracks.length,
            tracks
          });
          return;
        }
        let oData = null;
        try {
          const oembedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent(raw)}`;
          const proxyData = await fetchHtml(oembedUrl);
          oData = JSON.parse(proxyData);
        } catch (e) {
          throw new Error("Could not fetch Spotify track info. Please check the URL.");
        }
        if (!oData) throw new Error("Spotify track not found.");
        const trackTitle = oData.title || "Spotify Track";
        const trackArtist = oData.author_name || oData.provider_name || "Spotify";
        completeFetch({
          type: "track",
          title: trackTitle,
          artist: trackArtist,
          thumbnail: oData.thumbnail_url,
          duration: 0,
          streamUrl: `ytsearch:${trackTitle} ${trackArtist === "Spotify" ? "" : trackArtist} audio`.replace(/\s+/g, " ").trim()
        });
      } else {
        throw new Error("Not a recognizable YouTube or Spotify URL");
      }
    } catch (err) {
      failFetch(err instanceof Error ? err.message : "Could not fetch media info. Check the URL.");
    }
  };
  const handleAddTrack = () => {
    if (!mediaResult || mediaResult.type !== "track") return;
    const mr = mediaResult;
    const song = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      title: mr.title,
      artist: mr.artist,
      url: mr.streamUrl,
      youtubeId: mr.youtubeId ?? void 0,
      coverUrl: mr.thumbnail,
      duration: mr.duration
    };
    addSongToPlaylist(playlistId, song);
    onClose();
    onSongAdded?.(song, playlistId);
  };
  const buildSongs = (tracks) => tracks.map((t, i) => ({
    id: `${Date.now()}_${i}`,
    title: t.title,
    artist: t.artist,
    url: t.streamUrl,
    youtubeId: t.youtubeId ?? void 0,
    coverUrl: t.thumbnail,
    duration: t.duration
  }));
  const handleAddAllToCurrent = () => {
    if (!mediaResult || mediaResult.type !== "playlist") return;
    setImporting(true);
    const songs = buildSongs(mediaResult.tracks);
    songs.forEach((s) => addSongToPlaylist(playlistId, s));
    setTimeout(() => {
      setImporting(false);
      onClose();
    }, 400);
  };
  const handleCreateNewPlaylist = () => {
    if (!mediaResult || mediaResult.type !== "playlist") return;
    setImporting(true);
    const songs = buildSongs(mediaResult.tracks);
    const newId = addPlaylistWithSongs(mediaResult.name, songs);
    setTimeout(() => {
      setImporting(false);
      onPlaylistCreated?.(newId);
      onClose();
    }, 400);
  };
  const TABS = [
    { key: "file", label: "Upload", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3.5 w-3.5 inline mr-1.5" }) },
    { key: "url", label: "URL", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "h-3.5 w-3.5 inline mr-1.5" }) },
    { key: "stream", label: "YouTube", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5 inline mr-1.5" }) }
  ];
  const isPlaylist = mediaResult?.type === "playlist";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: `bg-card border border-border rounded-xl p-6 shadow-2xl w-full ${isPlaylist ? "max-w-lg" : "max-w-md"}`,
          initial: { scale: 0.95, y: 20 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.95, y: 20 },
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "Add to playlist" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", onClick: onClose, className: "h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0 mb-5 border-b border-border", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setTab(t.key),
                className: `px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${tab === t.key ? "text-foreground border-b-2 border-[#1DB954] -mb-px" : "text-muted-foreground hover:text-foreground"}`,
                children: [
                  t.icon,
                  t.label
                ]
              },
              t.key
            )) }),
            tab === "file" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "border-2 border-dashed border-border rounded-xl p-10 text-center cursor-pointer hover:border-[#1DB954]/60 hover:bg-[#1DB954]/5 transition-colors",
                onClick: () => fileRef.current?.click(),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-10 w-10 mx-auto mb-3 text-muted-foreground/50" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "Choose files" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "MP3, WAV, OGG, M4A" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#1DB954]/60 mt-2", children: "Edit details will open after upload" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "audio/*", multiple: true, className: "hidden", onChange: handleFile })
                ]
              }
            ),
            tab === "url" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: url, onChange: (e) => setUrl(e.target.value), placeholder: "https://example.com/song.mp3", className: "bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-[#1DB954]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Song title", className: "bg-muted border-border text-foreground placeholder:text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: artist, onChange: (e) => setArtist(e.target.value), placeholder: "Artist name", className: "bg-muted border-border text-foreground placeholder:text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-full mt-2", onClick: handleUrl, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
                "Add Song"
              ] })
            ] }),
            tab === "stream" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: streamInput,
                    onChange: (e) => {
                      setStreamInput(e.target.value);
                      setFetchState("idle");
                      setMediaResult(null);
                    },
                    onKeyDown: (e) => e.key === "Enter" && handleFetchStream(),
                    placeholder: "Paste YouTube link…",
                    className: "flex-1 px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-[#1DB954]/50"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: handleFetchStream,
                    disabled: fetchState === "loading" || !streamInput.trim(),
                    className: "relative overflow-hidden px-4 py-2.5 bg-[#1DB954] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#1ed760] text-black font-bold rounded-lg text-sm transition-all duration-300 flex items-center gap-1.5 active:scale-95 shrink-0",
                    children: [
                      fetchState === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            className: "absolute inset-y-0 left-0 bg-gradient-to-r from-white/10 via-white/35 to-white/50 border-r-2 border-white/90 shadow-[0_0_12px_rgba(255,255,255,1)] z-0",
                            initial: { width: "0%" },
                            animate: { width: `${progress}%` },
                            transition: { type: "tween", ease: "easeOut", duration: 0.15 }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent z-0",
                            animate: { x: ["-100%", "100%"] },
                            transition: { repeat: Infinity, duration: 1.4, ease: "linear" }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10 flex items-center gap-1.5", children: fetchState === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          "Detecting (",
                          Math.round(progress),
                          "%)"
                        ] })
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-4 w-4 shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fetch" })
                      ] }) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: [
                "youtube.com/watch?v=…",
                "youtube.com/playlist?list=…"
              ].map((hint) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60 bg-muted/60 px-2 py-0.5 rounded-full font-mono", children: hint }, hint)) }),
              fetchState === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2.5 text-xs text-red-400", children: fetchError }),
              fetchState === "done" && mediaResult?.type === "track" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 6 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-muted/60 rounded-xl overflow-hidden border border-border",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 p-3 items-center", children: [
                      mediaResult.thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: mediaResult.thumbnail, alt: "", className: "w-14 h-14 rounded-lg object-cover shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-lg bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-6 w-6 text-muted-foreground/50" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: mediaResult.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: mediaResult.artist }),
                        mediaResult.duration > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-0.5", children: formatTime(mediaResult.duration) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-[#1DB954] animate-pulse shrink-0", title: "Ready to stream" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "w-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-full text-sm",
                        onClick: handleAddTrack,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
                          "Add to playlist"
                        ]
                      }
                    ) })
                  ]
                }
              ),
              fetchState === "done" && mediaResult?.type === "playlist" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 6 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-muted/60 rounded-xl border border-border overflow-hidden",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 p-4 items-center border-b border-border", children: [
                      mediaResult.thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: mediaResult.thumbnail, alt: "", className: "w-14 h-14 rounded-lg object-cover shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-lg bg-gradient-to-br from-purple-700 to-indigo-900 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "h-6 w-6 text-white/60" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-[#1DB954] font-bold mb-0.5", children: "Playlist detected" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground truncate", children: mediaResult.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          mediaResult.tracks.length,
                          " songs",
                          mediaResult.trackCount > mediaResult.tracks.length && ` (showing ${mediaResult.tracks.length} of ${mediaResult.trackCount})`
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-48 overflow-y-auto", children: mediaResult.tracks.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-2 hover:bg-accent/30 transition-colors", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50 w-4 text-right shrink-0", children: i + 1 }),
                      t.thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: t.thumbnail, alt: "", className: "w-8 h-8 rounded object-cover shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded bg-muted shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground truncate", children: t.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground truncate", children: t.artist })
                      ] }),
                      t.duration > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50 shrink-0", children: formatTime(t.duration) })
                    ] }, i)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col gap-2 border-t border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          className: "w-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-full text-sm",
                          onClick: handleCreateNewPlaylist,
                          disabled: importing,
                          children: [
                            importing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
                            'Create new playlist "',
                            mediaResult.name,
                            '"'
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          variant: "outline",
                          className: "w-full border-border text-foreground hover:bg-muted/60 rounded-full text-sm",
                          onClick: handleAddAllToCurrent,
                          disabled: importing,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
                            "Add all ",
                            mediaResult.tracks.length,
                            ' songs to "',
                            currentPlaylistName,
                            '"'
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              fetchState === "idle" && !mediaResult && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6 text-muted-foreground/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "h-8 w-8 mx-auto mb-2 opacity-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Paste a YouTube link — single track or entire playlist" })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function SongListItem({
  song,
  idx,
  selId,
  isActive,
  activeItemId,
  isPlayingThis,
  duration,
  playSong,
  removeSongFromPlaylist,
  setEditSong,
  setActiveItemId
}) {
  const controls = useDragControls();
  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;
  const [sg0, sg1] = getGrad(song.title);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ReorderItem, { as: "div", value: song, dragListener: !isMobile, dragControls: controls, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: idx * 0.02 },
        className: `md:hidden grid gap-2 px-2 py-2 rounded-md transition-colors border border-border/30 ${isActive ? "bg-muted border-[#1DB954]/30" : activeItemId === song.id ? "bg-muted/70" : "hover:bg-muted/40"}`,
        style: { gridTemplateColumns: "auto 1fr auto" },
        onClick: () => {
          setActiveItemId(song.id);
          playSong(song, selId);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center justify-center flex-shrink-0 cursor-grab active:cursor-grabbing px-2 py-1",
              onPointerDown: (e) => {
                if (isMobile) {
                  e.preventDefault();
                  controls.start(e);
                }
              },
              style: { touchAction: "none" },
              onClick: (e) => e.stopPropagation(),
              children: isPlayingThis ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-0.5 h-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "w-0.5 bg-[#1DB954] rounded-full", animate: { height: ["30%", "100%", "30%"] }, transition: { repeat: Infinity, duration: 0.6, delay: i * 0.2 } }, i)) }) : isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#1DB954] font-semibold text-xs", children: [
                "| ",
                idx + 1
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                "| ",
                idx + 1
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-8 h-8 rounded flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${sg0} ${sg1}`, children: song.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: song.coverUrl, alt: "", className: "w-full h-full object-cover rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-3 w-3 text-white/50" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xs font-medium truncate ${isActive ? "text-[#1DB954]" : "text-foreground"}`, children: song.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground truncate", children: song.artist })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Edit", onClick: (e) => {
              e.stopPropagation();
              setEditSong({ song, playlistId: selId });
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", destructive: true, onClick: (e) => {
              e.stopPropagation();
              removeSongFromPlaylist(selId, song.id);
            } })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: idx * 0.02 },
        className: `hidden md:grid group gap-4 px-4 py-3 rounded-md cursor-pointer transition-colors ${isActive ? "bg-muted" : activeItemId === song.id ? "bg-muted/70" : "hover:bg-muted/40"}`,
        style: { gridTemplateColumns: "28px 1fr 80px 64px" },
        onClick: () => {
          setActiveItemId(song.id);
          playSong(song, selId);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center text-sm font-semibold pointer-events-none", children: isPlayingThis ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-0.5 h-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "w-0.5 bg-[#1DB954] rounded-full", animate: { height: ["30%", "100%", "30%"] }, transition: { repeat: Infinity, duration: 0.6, delay: i * 0.2 } }, i)) }) : isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#1DB954] text-sm", children: [
            "| ",
            idx + 1
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground group-hover:hidden text-sm", children: [
              "| ",
              idx + 1
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3.5 w-3.5 text-foreground hidden group-hover:block" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-10 h-10 rounded flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${sg0} ${sg1}`, children: song.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: song.coverUrl, alt: "", className: "w-full h-full object-cover rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-4 w-4 text-white/50" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm font-medium truncate ${isActive ? "text-[#1DB954]" : "text-foreground"}`, children: song.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: song.artist }),
              song.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/60 truncate", children: song.description }),
              song.tags && song.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-0.5 flex-wrap", children: song.tags.slice(0, 3).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] bg-[#1DB954]/15 text-[#1DB954] px-1.5 py-0.5 rounded-full", children: [
                "#",
                t
              ] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground tabular-nums", children: isActive ? formatTime(duration) : song.duration > 0 ? formatTime(song.duration) : "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename / Edit", shortcut: "F2", onClick: (e) => {
              e.stopPropagation();
              setEditSong({ song, playlistId: selId });
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", shortcut: "Del", destructive: true, onClick: (e) => {
              e.stopPropagation();
              removeSongFromPlaylist(selId, song.id);
            } })
          ] }) })
        ]
      }
    )
  ] });
}
function MusicPage() {
  const {
    playlists,
    currentSong,
    currentPlaylistId,
    isPlaying,
    duration,
    volume,
    isMuted,
    progress,
    addPlaylist,
    deletePlaylist,
    renamePlaylist,
    updatePlaylistCover,
    updatePlaylistColor,
    updatePlaylistBg,
    updatePlaylistDescription,
    removeSongFromPlaylist,
    playSong,
    nextSong,
    reorderPlaylists,
    reorderSongs,
    analyserNode,
    hasLiveAnalyser
  } = useMusicContext();
  const coverInputRef = reactExports.useRef(null);
  const { theme } = useAppContext();
  const [selId, setSelId] = reactExports.useState(playlists[0]?.id || "default");
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [showSearch, setShowSearch] = reactExports.useState(false);
  const [showColorWheel, setShowColorWheel] = reactExports.useState(false);
  const colorBtnRef = reactExports.useRef(null);
  const [wheelPos, setWheelPos] = reactExports.useState({ left: 16, top: 16 });
  reactExports.useLayoutEffect(() => {
    if (!showColorWheel || !colorBtnRef.current) return;
    const rect = colorBtnRef.current.getBoundingClientRect();
    const popW = 236;
    const popH = 310;
    const pad = 12;
    const left = Math.min(Math.max(pad, rect.right - popW), window.innerWidth - popW - pad);
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow >= popH + pad ? rect.bottom + 8 : Math.max(pad, rect.top - popH - 8);
    setWheelPos({ left, top });
  }, [showColorWheel]);
  reactExports.useEffect(() => {
    if (!showColorWheel) return;
    const onKey = (e) => {
      if (e.key === "Escape") setShowColorWheel(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showColorWheel]);
  const [editSong, setEditSong] = reactExports.useState(null);
  const [newName, setNewName] = reactExports.useState("");
  const [showNew, setShowNew] = reactExports.useState(false);
  const [editId, setEditId] = reactExports.useState(null);
  const [editName, setEditName] = reactExports.useState("");
  const [editingDesc, setEditingDesc] = reactExports.useState(false);
  const [descDraft, setDescDraft] = reactExports.useState("");
  const [filterTab, setFilterTab] = reactExports.useState("all");
  const [showMobileSidebar, setShowMobileSidebar] = reactExports.useState(() => typeof window !== "undefined" ? window.innerWidth < 768 : false);
  const [activeItemId, setActiveItemId] = reactExports.useState(null);
  const [localPlaylists, setLocalPlaylists] = reactExports.useState(playlists);
  reactExports.useEffect(() => setLocalPlaylists(playlists), [playlists]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      let itemType = null;
      let targetPlaylist = null;
      let targetSong = null;
      if (activeItemId) {
        targetPlaylist = playlists.find((p) => p.id === activeItemId);
        if (targetPlaylist) {
          itemType = "playlist";
        } else {
          for (const p of playlists) {
            targetSong = p.songs.find((s) => s.id === activeItemId);
            if (targetSong) {
              itemType = "song";
              targetPlaylist = p;
              break;
            }
          }
        }
      }
      if (!e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (itemType === "song") setShowAdd(true);
        else setShowNew(true);
      } else if (e.key === "F2") {
        if (!itemType) return;
        e.preventDefault();
        if (itemType === "playlist") {
          setEditId(targetPlaylist.id);
          setEditName(targetPlaylist.name);
        } else if (itemType === "song") setEditSong({ song: targetSong, playlistId: targetPlaylist.id });
      } else if (e.key === "Delete") {
        if (!itemType) return;
        e.preventDefault();
        if (itemType === "playlist" && targetPlaylist.id !== "default") deletePlaylist(targetPlaylist.id);
        else if (itemType === "song") removeSongFromPlaylist(targetPlaylist.id, targetSong.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItemId, playlists, deletePlaylist, removeSongFromPlaylist]);
  const bgClass = "bg-background";
  const sidebarBg = "bg-sidebar";
  const textClass = "text-foreground";
  const mutedTextClass = "text-muted-foreground";
  const accentColor = "#1DB954";
  const accentHover = "#1ed760";
  const sel = localPlaylists.find((p) => p.id === selId) || localPlaylists[0];
  const selIdx = Math.max(0, playlists.findIndex((p) => p.id === selId));
  const activeColorIdx = typeof sel?.colorIndex === "number" ? sel.colorIndex : selIdx;
  const [g0, g1, isLightGrad] = sel ? getGrad(activeColorIdx) : getGrad(0);
  reactExports.useEffect(() => {
    setEditingDesc(false);
    setDescDraft(sel?.description || "");
  }, [sel?.id, sel?.description]);
  const saveDescription = () => {
    if (sel) {
      const trimmed = descDraft.trim();
      updatePlaylistDescription(sel.id, trimmed || void 0);
    }
    setEditingDesc(false);
  };
  const createPlaylist = () => {
    if (!newName.trim()) return;
    addPlaylist(newName.trim());
    setNewName("");
    setShowNew(false);
  };
  const saveRename = () => {
    if (editId && editName.trim()) renamePlaylist(editId, editName.trim());
    setEditId(null);
  };
  const SidebarContent = reactExports.useMemo(() => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-full md:w-48 lg:w-56 xl:w-72 flex-shrink-0 flex flex-col p-1 md:p-2 gap-2 overflow-hidden ${showMobileSidebar ? "flex fixed inset-0 z-[200] bg-background/95 backdrop-blur-xl md:relative md:z-auto md:bg-transparent" : "hidden md:flex"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${sidebarBg} rounded-lg flex-1 flex flex-col overflow-hidden border border-border`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `flex items-center gap-2 ${mutedTextClass} hover:text-foreground transition-colors font-bold text-sm`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "h-5 w-5" }),
          "Your Library"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setShowNew((v) => !v),
              className: `h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted/60 ${mutedTextClass} hover:text-foreground transition-colors`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `hidden md:flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted/60 ${mutedTextClass} hover:text-foreground transition-colors`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowMobileSidebar(false), className: `md:hidden h-8 w-8 flex items-center justify-center rounded-full bg-muted/30 hover:bg-muted/60 ${mutedTextClass} hover:text-foreground transition-colors ml-1`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["all", "playlists"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setFilterTab(f),
          className: `px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize
                    ${filterTab === f ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-muted/70"}`,
          children: f === "all" ? "All" : "Playlists"
        },
        f
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showNew && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: "auto" }, exit: { opacity: 0, height: 0 }, className: "px-4 overflow-hidden flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: newName,
          onChange: (e) => setNewName(e.target.value),
          placeholder: "Playlist name",
          className: "bg-muted text-foreground placeholder:text-muted-foreground/50 border-0 h-8 text-sm focus-visible:ring-[#1DB954]",
          onKeyDown: (e) => e.key === "Enter" && createPlaylist(),
          autoFocus: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "icon", className: `h-8 w-8 text-black flex-shrink-0`, style: { backgroundColor: accentColor }, onMouseEnter: (e) => e.currentTarget.style.backgroundColor = accentHover, onMouseLeave: (e) => e.currentTarget.style.backgroundColor = accentColor, onClick: createPlaylist, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderGroup, { as: "div", axis: "y", values: localPlaylists, onReorder: (newPlaylists) => {
      setLocalPlaylists(newPlaylists);
      reorderPlaylists(newPlaylists);
    }, className: "flex-1 overflow-y-auto px-2 pb-2 space-y-0.5", children: localPlaylists.map((p, pIdx) => {
      const [pg0, pg1] = getGrad(typeof p.colorIndex === "number" ? p.colorIndex : pIdx);
      const pCover = getPlaylistCover(p);
      const isActive = p.id === selId;
      const isPlayingThis = currentPlaylistId === p.id && isPlaying;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderItem, { as: "div", value: p, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `group flex items-center gap-3 px-2 py-2 rounded-md cursor-pointer transition-colors
                    ${isActive ? "bg-muted" : activeItemId === p.id ? "bg-muted/70" : "hover:bg-muted/50"}`,
          onClick: () => {
            setSelId(p.id);
            setActiveItemId(p.id);
            setShowMobileSidebar(false);
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-10 h-10 rounded flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${pg0} ${pg1} overflow-hidden`, children: pCover ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: pCover, alt: "", referrerPolicy: "no-referrer", className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-4 w-4 text-white/60" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              editId === p.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  className: `bg-transparent text-sm ${textClass} outline-none border-b border-[#1DB954] w-full`,
                  value: editName,
                  onChange: (e) => setEditName(e.target.value),
                  onBlur: saveRename,
                  onKeyDown: (e) => e.key === "Enter" && saveRename(),
                  autoFocus: true,
                  onClick: (e) => e.stopPropagation()
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm font-medium truncate ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`, children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60", children: [
                "Playlist · ",
                p.songs.length,
                " songs"
              ] })
            ] }),
            isPlayingThis && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-0.5 h-4 flex-shrink-0", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "w-0.5 bg-[#1DB954] rounded-full", animate: { height: ["30%", "100%", "30%"] }, transition: { repeat: Infinity, duration: 0.6, delay: i * 0.2 } }, i)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(ThreeDotMenu, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Pencil, label: "Rename", shortcut: "F2", onClick: (e) => {
                e.stopPropagation();
                setEditId(p.id);
                setEditName(p.name);
              } }),
              p.id !== "default" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { icon: Trash2, label: "Delete", shortcut: "Del", destructive: true, onClick: (e) => {
                e.stopPropagation();
                deletePlaylist(p.id);
              } })
            ] })
          ]
        },
        p.id
      ) }, p.id);
    }) })
  ] }) }), [localPlaylists, selId, currentPlaylistId, isPlaying, showNew, newName, editId, editName, filterTab, showMobileSidebar, activeItemId]);
  const SongTableContent = reactExports.useMemo(() => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-2 sm:px-4 md:px-6 pb-4", children: !sel || sel.songs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 sm:py-20 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-12 sm:h-16 w-12 sm:w-16 text-foreground/10 mb-3 sm:mb-4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold mb-1 text-sm sm:text-base", children: "It's quiet in here" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6", children: "Add songs to get started." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => setShowAdd(true),
        className: "px-4 sm:px-6 py-1.5 sm:py-2 border border-border text-foreground rounded-full text-xs sm:text-sm font-semibold hover:border-foreground transition-colors",
        children: "Add songs"
      }
    )
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "hidden md:grid gap-4 px-2 sm:px-4 py-2 border-b border-border mb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider select-none",
        style: { gridTemplateColumns: "28px 1fr 80px 64px" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReorderGroup, { as: "div", axis: "y", values: sel.songs, onReorder: (newSongs) => {
      setLocalPlaylists((prev) => prev.map((p) => p.id === selId ? { ...p, songs: newSongs } : p));
      reorderSongs(selId, newSongs);
    }, className: "space-y-1", children: sel.songs.map((song, idx) => {
      const isActive = currentSong?.id === song.id;
      const isPlayingThis = isActive && isPlaying;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        SongListItem,
        {
          song,
          idx,
          selId,
          isActive,
          activeItemId,
          isPlayingThis,
          duration,
          playSong,
          removeSongFromPlaylist,
          setEditSong,
          setActiveItemId
        },
        song.id
      );
    }) })
  ] }) }), [sel, selId, currentSong, isPlaying, activeItemId, duration]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: `flex h-full ${bgClass} pb-20 overflow-hidden flex-col md:flex-row`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
      showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(
        AddSongModal,
        {
          playlistId: selId,
          onClose: () => setShowAdd(false),
          onSongAdded: (song, pid) => setEditSong({ song, playlistId: pid }),
          onPlaylistCreated: (newId) => setSelId(newId)
        }
      ),
      showSearch && /* @__PURE__ */ jsxRuntimeExports.jsx(
        YouTubeSearchModal,
        {
          playlistId: selId,
          onClose: () => setShowSearch(false),
          onSongAdded: (song) => setEditSong({ song, playlistId: selId })
        }
      ),
      editSong && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EditSongModal,
        {
          song: editSong.song,
          playlistId: editSong.playlistId,
          onClose: () => setEditSong(null)
        }
      )
    ] }),
    SidebarContent,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col overflow-hidden rounded-none sm:rounded-lg bg-card m-0 sm:m-2 sm:ml-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `${sel?.customBgCss ? "" : `bg-gradient-to-b ${g0} ${g1}`} px-3 sm:px-4 md:px-6 pt-12 sm:pt-5 md:pt-6 pb-12 sm:pb-14 flex-shrink-0 relative overflow-hidden transition-colors duration-300`,
          style: sel?.customBgCss ? { background: sel.customBgCss } : void 0,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MusicSpectrum3D,
              {
                isPlaying,
                analyserNode,
                hasLiveAnalyser,
                volume,
                isMuted,
                backgroundHint: sel?.customBgHex || `${g0} ${g1}`,
                trackMeta: currentSong,
                progress,
                duration,
                className: "absolute left-0 right-0 bottom-0 h-20 sm:h-28 md:h-32 opacity-100 pointer-events-none z-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowMobileSidebar(true), className: "md:hidden absolute top-4 left-4 z-10 px-3 py-1.5 bg-black/20 rounded-full text-white/90 hover:text-white hover:bg-black/40 backdrop-blur-md flex items-center gap-1.5 text-xs font-medium transition-colors", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "h-3.5 w-3.5" }),
              " Library"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-5", children: [
              (() => {
                const activeCover = getPlaylistCover(sel);
                const thumbs = (sel?.songs || []).map(getSongThumb).filter((u) => Boolean(u));
                const pickRandomThumb = () => {
                  if (!sel || thumbs.length === 0) return;
                  const candidates = thumbs.length > 1 ? thumbs.filter((t) => t !== activeCover) : thumbs;
                  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || thumbs[0];
                  updatePlaylistCover(sel.id, chosen);
                };
                const onCoverFile = async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file || !sel) return;
                  try {
                    const dataUrl = await resizeImageToDataUrl(file);
                    updatePlaylistCover(sel.id, dataUrl);
                  } catch {
                  }
                };
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `group/cover relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br ${g0} ${g1} shadow-xl rounded-xl border ${isLightGrad ? "border-black/10" : "border-white/15"} flex items-center justify-center flex-shrink-0 overflow-hidden`, children: [
                  activeCover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: activeCover,
                      alt: sel?.name || "Playlist cover",
                      referrerPolicy: "no-referrer",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: `h-12 sm:h-16 md:h-20 w-12 sm:w-16 md:w-20 ${isLightGrad ? "text-slate-900/25" : "text-white/25"}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: coverInputRef,
                      type: "file",
                      accept: "image/*",
                      className: "hidden",
                      onChange: onCoverFile
                    }
                  ),
                  sel && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-black/45 opacity-0 group-hover/cover:opacity-100 focus-within:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => coverInputRef.current?.click(),
                        className: "w-full max-w-[132px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-900 text-[11px] font-bold shadow transition-transform active:scale-95",
                        title: "Choose custom cover image",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "h-3.5 w-3.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Image" })
                        ]
                      }
                    ),
                    thumbs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: pickRandomThumb,
                        className: "w-full max-w-[132px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white text-[11px] font-bold border border-white/25 shadow transition-transform active:scale-95",
                        title: "Pick random thumbnail from playlist tracks",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "h-3.5 w-3.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Random" })
                        ]
                      }
                    )
                  ] }),
                  sel?.coverUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: (e) => {
                        e.stopPropagation();
                        updatePlaylistCover(sel.id, void 0);
                      },
                      className: "absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center opacity-0 group-hover/cover:opacity-100 transition-opacity",
                      title: "Reset to auto thumbnail",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                    }
                  )
                ] });
              })(),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 pb-0 sm:pb-1 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-[9px] sm:text-[10px] md:text-[11px] font-bold uppercase tracking-widest mb-1 sm:mb-2 ${isLightGrad ? "text-slate-900/80" : "text-white/90"}`, children: "Playlist" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: `text-2xl sm:text-3xl md:text-4xl font-black leading-none mb-2 truncate ${isLightGrad ? "text-slate-950" : "text-white"}`, children: sel?.name || "Library" }),
                sel && editingDesc ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    autoFocus: true,
                    type: "text",
                    value: descDraft,
                    onChange: (e) => setDescDraft(e.target.value),
                    onBlur: saveDescription,
                    onKeyDown: (e) => {
                      if (e.key === "Enter") saveDescription();
                      if (e.key === "Escape") {
                        setDescDraft(sel.description || "");
                        setEditingDesc(false);
                      }
                    },
                    maxLength: 140,
                    placeholder: "Write a playlist description…",
                    className: `w-full max-w-md mb-1.5 px-2 py-0.5 rounded-md text-xs sm:text-sm outline-none border backdrop-blur-sm ${isLightGrad ? "bg-white/65 border-slate-900/20 text-slate-900 placeholder:text-slate-700/60" : "bg-black/25 border-white/25 text-white placeholder:text-white/60"}`
                  }
                ) : sel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setDescDraft(sel.description || "");
                      setEditingDesc(true);
                    },
                    className: `group/desc mb-1.5 max-w-md inline-flex items-center gap-1.5 text-left text-xs sm:text-sm transition-opacity ${sel.description ? isLightGrad ? "text-slate-900/85 hover:text-slate-950" : "text-white/90 hover:text-white" : isLightGrad ? "text-slate-900/55 hover:text-slate-900/90" : "text-white/55 hover:text-white/90"}`,
                    title: "Click to edit playlist description",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: sel.description || "Add a description…" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3 shrink-0 opacity-0 group-hover/desc:opacity-80 transition-opacity" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-xs sm:text-sm ${isLightGrad ? "text-slate-900/75" : "text-white/80"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold ${isLightGrad ? "text-slate-950" : "text-white"}`, children: "OM" }),
                  " · ",
                  sel?.songs.length || 0,
                  " songs"
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex items-center gap-2 sm:gap-3 md:gap-5 flex-shrink-0 bg-gradient-to-b from-background/20 to-transparent flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => {
              const s = sel?.songs[0];
              if (s) playSong(s, selId);
            },
            className: "w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#1DB954] hover:bg-[#1ed760] hover:scale-105 rounded-full flex items-center justify-center transition-all shadow-lg flex-shrink-0",
            children: isPlaying && currentPlaylistId === selId ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 sm:h-5 md:h-6 w-4 sm:w-5 md:w-6 text-black" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 sm:h-5 md:h-6 w-4 sm:w-5 md:w-6 text-black ml-1" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "flex items-center gap-1 sm:gap-1.5 text-muted-foreground hover:text-foreground text-xs sm:text-sm font-medium transition-colors flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 sm:h-4 w-3.5 sm:w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowSearch(true), className: "flex items-center gap-1 sm:gap-1.5 text-muted-foreground hover:text-foreground text-xs sm:text-sm font-medium transition-colors flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-3.5 sm:h-4 w-3.5 sm:w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Search" })
        ] }),
        sel && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              ref: colorBtnRef,
              type: "button",
              onClick: () => setShowColorWheel((v) => !v),
              "aria-label": "Choose playlist background color",
              title: "Playlist Color Wheel",
              className: "w-9 h-9 rounded-full border-2 border-white/60 shadow-md hover:scale-110 transition-transform cursor-pointer flex items-center justify-center overflow-hidden",
              style: {
                background: "conic-gradient(#ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-3.5 h-3.5 rounded-full border border-white shadow-sm",
                  style: { backgroundColor: sel.customBgHex || "#a5b4fc" }
                }
              )
            }
          ),
          showColorWheel && reactDomExports.createPortal(
            /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "fixed inset-0 z-[9990]",
                  onClick: () => setShowColorWheel(false),
                  onTouchStart: () => setShowColorWheel(false)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "fixed z-[9995]",
                  style: { left: wheelPos.left, top: wheelPos.top },
                  onClick: (e) => e.stopPropagation(),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RgbColorWheelPicker,
                    {
                      value: sel.customBgHex || "#a5b4fc",
                      onChange: (hex) => updatePlaylistBg(sel.id, hex, buildPlaylistBgFromHex(hex)),
                      onRandomMix: () => {
                        const next = generateRandomLightVibgyorBg();
                        updatePlaylistBg(sel.id, next.hex, next.css);
                      },
                      onClose: () => setShowColorWheel(false)
                    }
                  )
                }
              )
            ] }),
            document.body
          )
        ] })
      ] }),
      SongTableContent
    ] })
  ] });
}
export {
  MusicPage as default
};
