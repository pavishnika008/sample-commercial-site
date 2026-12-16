import { useCallback, useEffect, useRef, useState } from 'react';

interface UseFrameSequenceOptions {
  isMobile: boolean;
  reducedMotion: boolean;
}

interface UseFrameSequenceResult {
  totalFrames: number;
  loadProgress: number;
  backgroundLoadedCount: number;
  firstFrameReady: boolean;
  isPreloaderDone: boolean;
  getFrame: (index: number) => HTMLImageElement | null;
}

interface SequenceLoadState {
  key: string;
  firstFrameReady: boolean;
  loadProgress: number;
  backgroundLoadedCount: number;
  isPreloaderDone: boolean;
}

function formatFrameUrl(folder: 'desktop' | 'mobile', index: number): string {
  const num = String(index + 1).padStart(4, '0');
  return `/frames/${folder}/frame_${num}.webp`;
}

function buildPriorityQueue(total: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(0);
  push(Math.round(total * 0.25));
  push(Math.round(total * 0.55));
  push(Math.round(total * 0.8));
  push(total - 1);

  for (const step of [12, 4, 2, 1]) {
    for (let i = 0; i < total; i += step) {
      push(i);
    }
  }

  return order;
}

export function useFrameSequence({
  isMobile,
  reducedMotion,
}: UseFrameSequenceOptions): UseFrameSequenceResult {
  const folder = isMobile ? 'mobile' : 'desktop';
  const totalFrames = isMobile ? 120 : 240;
  const activeKey = `${folder}:${reducedMotion ? 'reduced' : 'full'}`;

  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [seqState, setSeqState] = useState<SequenceLoadState>(() => ({
    key: activeKey,
    firstFrameReady: false,
    loadProgress: 0,
    backgroundLoadedCount: 0,
    isPreloaderDone: false,
  }));

  useEffect(() => {
    let cancelled = false;
    framesRef.current = new Array<HTMLImageElement | null>(totalFrames).fill(null);

    const criticalTarget = reducedMotion
      ? 5
      : isMobile
        ? Math.min(36, totalFrames)
        : totalFrames;

    const queue = buildPriorityQueue(totalFrames);
    let loadedCount = 0;
    let cursor = 0;
    let firstReady = false;

    const commitProgress = () => {
      if (cancelled) return;
      const pct = Math.min(100, Math.round((loadedCount / criticalTarget) * 100));
      setSeqState({
        key: activeKey,
        firstFrameReady: firstReady,
        loadProgress: pct,
        backgroundLoadedCount: loadedCount,
        isPreloaderDone: loadedCount >= criticalTarget,
      });
    };

    const loadSingleFrame = (frameIndex: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }

        const img = new Image();
        img.decoding = 'async';
        if (frameIndex === 0) {
          img.fetchPriority = 'high';
        }

        const finalize = () => {
          if (cancelled) {
            resolve();
            return;
          }
          framesRef.current[frameIndex] = img;
          loadedCount += 1;
          if (frameIndex === 0) {
            firstReady = true;
          }
          commitProgress();
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finalize).catch(finalize);
          } else {
            finalize();
          }
        };

        img.onerror = () => {
          loadedCount += 1;
          commitProgress();
          resolve();
        };

        img.src = formatFrameUrl(folder, frameIndex);
      });

    const runWorkers = async () => {
      const firstIndex = queue[0];
      cursor = 1;
      await loadSingleFrame(firstIndex);

      if (cancelled) return;

      const concurrency = isMobile ? 4 : 8;
      const worker = async () => {
        while (!cancelled) {
          const nextPos = cursor++;
          if (nextPos >= queue.length) break;
          const idx = queue[nextPos];
          await loadSingleFrame(idx);

          if (isMobile && loadedCount > criticalTarget) {
            await new Promise((r) => setTimeout(r, 12));
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, () => worker()));
    };

    runWorkers();

    return () => {
      cancelled = true;
    };
  }, [activeKey, folder, totalFrames, isMobile, reducedMotion]);

  const getFrame = useCallback(
    (index: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      if (!frames.length) return null;
      const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));

      if (frames[clamped]) return frames[clamped];

      for (let offset = 1; offset < totalFrames; offset++) {
        if (clamped - offset >= 0 && frames[clamped - offset]) {
          return frames[clamped - offset];
        }
        if (clamped + offset < totalFrames && frames[clamped + offset]) {
          return frames[clamped + offset];
        }
      }
      return null;
    },
    [totalFrames]
  );

  const isCurrent = seqState.key === activeKey;

  return {
    totalFrames,
    loadProgress: isCurrent ? seqState.loadProgress : 0,
    backgroundLoadedCount: isCurrent ? seqState.backgroundLoadedCount : 0,
    firstFrameReady: isCurrent ? seqState.firstFrameReady : false,
    isPreloaderDone: isCurrent ? seqState.isPreloaderDone : false,
    getFrame,
  };
}
