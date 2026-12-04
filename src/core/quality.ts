import Phaser from 'phaser';
import { Layout, Touch } from './theme';
import { flags } from './flags';

/**
 * How many pixels the game actually draws.
 *
 * Every scene is laid out on a 1920x1080 stage, and until Dec 2026 the canvas
 * was that size too, whatever screen it ended up on. A school PC with a
 * 1366x768 monitor and a tired integrated GPU was filling two million pixels a
 * frame, ten layers deep (painting, fog sheets, light, grade), to show them at
 * half that. Measured in a software renderer — what Chrome falls back to on a
 * blocklisted driver — the village ran at 7 frames a second.
 *
 * So the canvas is drawn at the size it is shown, and the cameras zoom the
 * 1920x1080 stage down into it. Nothing else changes: positions, hit areas and
 * pointer.worldX are all still in stage pixels. On a 1366-wide screen the
 * frame looks the same and costs half as much.
 *
 * If the frames still come slowly, it steps down a size, and remembers that
 * for the rest of the visit (the session, not for good: a frame watch can be
 * fooled, and a wrong guess should not follow a machine around). `?q=1920` (or 1280, 960…) pins a width for testing.
 */

/** Widths the canvas may take, all 16:9. */
const STEPS = [960, 1280, 1600, 1920] as const;
const STORE = 'vecasvaras.renderCap.v1';

const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
const pinned = Number(params.get('q')) || 0;

const readCap = (): number => {
  try {
    return Number(sessionStorage.getItem(STORE)) || Layout.width;
  } catch {
    return Layout.width;
  }
};

const writeCap = (w: number): void => {
  try {
    sessionStorage.setItem(STORE, String(w));
  } catch {
    /* best effort */
  }
};

/** Chrome and Firefox fall back to drawing on the CPU when the GPU driver is blocklisted. */
export const softwareGL: boolean = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
})();

// On the CPU every fog sheet is paid for twice over: drop the ambient layers.
if (softwareGL && !params.get('fx')) flags.lite = true;

/** The size the canvas is shown at, in device pixels. */
const shownWidth = (): number => {
  if (typeof window === 'undefined') return Layout.width;
  const w = window.innerWidth || Layout.width;
  const h = window.innerHeight || Layout.height;
  const css = Math.min(w, (h * Layout.width) / Layout.height);
  return css * Math.min(window.devicePixelRatio || 1, 3);
};

/**
 * The smallest step that still covers the screen. On a desktop a little
 * upscaling is invisible (a 1366 monitor gets 1280); a phone is read at arm's
 * length and its type went soft, so it gets the full size it shows.
 */
const fitStep = (cap: number): number => {
  if (pinned) return Phaser.Math.Clamp(Math.round(pinned), 480, Layout.width);
  const want = shownWidth() * (Touch ? 1 : 0.9);
  const fit = STEPS.find((s) => s >= want) ?? Layout.width;
  return Math.min(fit, cap, softwareGL ? 960 : Layout.width);
};

/** The width to boot at. */
export const bootWidth = (): number => fitStep(readCap());

const sizeOf = (w: number) => ({ w, h: Math.round((w * Layout.height) / Layout.width) });

/** Zooms a scene's cameras so the 1920x1080 stage fills a canvas of the current size. */
export function fitCameras(scene: Phaser.Scene): void {
  const cams = scene.cameras;
  if (!cams) return;
  const { width, height } = scene.scale;
  const zoom = width / Layout.width;
  cams.cameras.forEach((c) => {
    c.setViewport(0, 0, width, height);
    c.setOrigin(0, 0);
    c.setZoom(zoom);
  });
}

/**
 * Keeps every scene's cameras fitted, follows the window when it changes size
 * (a phone going fullscreen gets sharper), and steps down when frames are slow.
 */
export function attachQuality(game: Phaser.Game): void {
  const resizeTo = (w: number): void => {
    const { h } = sizeOf(w);
    if (game.scale.width === w && game.scale.height === h) return;
    game.scale.resize(w, h);
    game.scene.getScenes(false).forEach((s) => fitCameras(s));
  };

  game.events.once(Phaser.Core.Events.READY, () => {
    game.scene.scenes.forEach((s) => {
      const fit = () => fitCameras(s);
      s.sys.events.on(Phaser.Scenes.Events.READY, fit);
      s.sys.events.on(Phaser.Scenes.Events.CREATE, fit);
    });
    game.scene.getScenes(false).forEach((s) => fitCameras(s));
  });

  let cap = readCap();
  let timer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => resizeTo(fitStep(cap)), 250);
  });

  if (pinned) return;

  // Frame watch: the median of a few seconds of frames, taken while the tab is
  // in front. Two slow windows in a row step the canvas down a size.
  const frames: number[] = [];
  let last = 0;
  let slow = 0;
  game.events.on(Phaser.Core.Events.POST_RENDER, () => {
    const now = performance.now();
    const d = now - last;
    last = now;
    // Only while someone is looking: a window behind another one, or a pane
    // the browser has put to the side, is throttled without being `hidden`.
    if (d <= 0 || d > 1000 || document.hidden || !document.hasFocus()) return;
    frames.push(d);
    if (frames.length < 90) return;
    frames.sort((a, b) => a - b);
    const median = frames[frames.length >> 1];
    frames.length = 0;
    slow = median > 40 ? slow + 1 : 0;
    if (slow < 2) return;
    slow = 0;
    const cur = game.scale.width;
    const lower = [...STEPS].reverse().find((s) => s < cur);
    if (!lower) return;
    cap = lower;
    writeCap(lower);
    resizeTo(lower);
  });
}
