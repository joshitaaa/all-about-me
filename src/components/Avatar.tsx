import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks';

const FPS = 24;
/**
 * The wave loop, as frame numbers in walk.mp4. Her hand slows to a stop at the two extremes of a
 * wave stroke (about 4.17s and 4.46s), so playing these frames forward then backward turns around
 * exactly where the hand is still: no seam, and no arm-raise or arm-drop in the loop.
 */
const LOOP_FIRST = 100;
const LOOP_LAST = 107;
const LOOP_START = LOOP_FIRST / FPS;
/** Canvas resolution; the clip is 720x1280 and shows at most ~360x640 CSS px. */
const W = 540;
const H = 960;
/** Pixels whose darkest channel is above FULL are fully transparent; below SOLID they are opaque. */
const FULL = 247;
const SOLID = 228;

/** Turns the clip's plain white background into real transparency. */
function keyOutWhite(img: ImageData) {
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const m = Math.min(d[i], d[i + 1], d[i + 2]);
    if (m <= SOLID) continue;
    if (m >= FULL) {
      d[i + 3] = 0;
      continue;
    }
    // Soft edge: partial alpha, with the white bleed removed so there is no halo.
    const a = (FULL - m) / (FULL - SOLID);
    d[i] = Math.max(0, Math.min(255, (d[i] - 255 * (1 - a)) / a));
    d[i + 1] = Math.max(0, Math.min(255, (d[i + 1] - 255 * (1 - a)) / a));
    d[i + 2] = Math.max(0, Math.min(255, (d[i + 2] - 255 * (1 - a)) / a));
    d[i + 3] = a * 255;
  }
}

/**
 * Pixar-style character clip: she walks in, turns to face the viewer and starts to wave, then
 * only the hand-waving frames loop. It is drawn to a canvas with its white background keyed out,
 * so she stands directly on the page.
 */
export const AvatarStage: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loopFrames = useRef<ImageData[] | null>(null);
  const [greeting, setGreeting] = useState(false);
  const [failed, setFailed] = useState(false);

  // Decode the loop frames up front, from a second copy of the clip, so looping needs no seeking.
  useEffect(() => {
    if (reduced) return;
    const cap = document.createElement('video');
    cap.src = '/avatar/walk.mp4';
    cap.muted = true;
    cap.preload = 'auto';
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const cx = c.getContext('2d', { willReadFrequently: true });
    let cancelled = false;

    const run = async () => {
      if (!cx) return;
      if (cap.readyState < 2) await new Promise<void>((r) => cap.addEventListener('loadeddata', () => r(), { once: true }));
      const frames: ImageData[] = [];
      for (let f = LOOP_FIRST; f <= LOOP_LAST; f++) {
        if (cancelled) return;
        await new Promise<void>((r) => {
          cap.addEventListener('seeked', () => r(), { once: true });
          cap.currentTime = f / FPS + 0.001;
        });
        cx.drawImage(cap, 0, 0, W, H);
        const img = cx.getImageData(0, 0, W, H);
        keyOutWhite(img);
        frames.push(img);
      }
      if (!cancelled) loopFrames.current = frames;
    };
    void run();

    return () => {
      cancelled = true;
      cap.removeAttribute('src');
      cap.load();
    };
  }, [reduced]);

  useEffect(() => {
    const v = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!v || !canvas || !ctx) return;

    let raf = 0;
    let lastTime = -1;
    const loop = { active: false, idx: 0, dir: 1, lastStep: 0 };

    const tick = (now: number) => {
      if (!reduced && !loop.active && v.currentTime >= LOOP_START) {
        setGreeting(true);
        if (loopFrames.current) {
          loop.active = true;
          loop.lastStep = now;
          v.pause();
        } else if (v.currentTime >= LOOP_LAST / FPS) {
          v.pause(); // frames not ready yet: hold the wave pose rather than run into the arm-drop
        }
      }

      if (loop.active && loopFrames.current) {
        const frames = loopFrames.current;
        if (now - loop.lastStep >= 1000 / FPS) {
          loop.lastStep = now;
          loop.idx += loop.dir;
          if (loop.idx >= frames.length - 1) loop.dir = -1;
          if (loop.idx <= 0) loop.dir = 1;
          loop.idx = Math.max(0, Math.min(frames.length - 1, loop.idx));
          ctx.putImageData(frames[loop.idx], 0, 0);
        }
      } else if (v.readyState >= 2 && v.currentTime !== lastTime) {
        lastTime = v.currentTime;
        ctx.drawImage(v, 0, 0, W, H);
        const frame = ctx.getImageData(0, 0, W, H);
        keyOutWhite(frame);
        ctx.putImageData(frame, 0, 0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // Reduced motion: no walking, just hold a waving pose.
  const onLoadedMetadata = () => {
    const v = videoRef.current;
    if (v && reduced) {
      v.currentTime = (LOOP_FIRST + LOOP_LAST) / 2 / FPS;
      setGreeting(true);
    }
  };

  if (failed) return null;

  return (
    <div className="relative mx-auto h-[420px] w-[236px] select-none sm:h-[560px] sm:w-[315px] lg:h-[640px] lg:w-[360px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 10 }}
        animate={{ opacity: greeting ? 1 : 0, scale: greeting ? 1 : 0.6, y: greeting ? 0 : 10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="pointer-events-none absolute -left-4 top-4 z-10 rounded-2xl rounded-br-sm border border-vibrant-purple/20 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-lg sm:-left-10"
      >
        Welcome! <span aria-hidden="true">👋</span>
      </motion.div>

      {/* The source clip is decoded off-screen; only the keyed canvas is visible. */}
      <video
        ref={videoRef}
        src="/avatar/walk.mp4"
        muted
        playsInline
        autoPlay={!reduced}
        preload="auto"
        className="pointer-events-none absolute h-px w-px opacity-0"
        onLoadedMetadata={onLoadedMetadata}
        onError={() => setFailed(true)}
      />
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        role="img"
        aria-label="Animated illustration of Joshita walking in, turning to face you and waving hello"
        className="h-full w-full object-contain"
      />
    </div>
  );
};
