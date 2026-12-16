import { useEffect, useRef, useState, type RefObject } from 'react'

export interface FramePreloaderState {
  framesRef: RefObject<(HTMLImageElement | null)[]>
  firstFrameReady: boolean
  isComplete: boolean
  progress: number
  loadedCount: number
  totalFrames: number
}

export function getFrameUrl(indexZeroBased: number, isMobile: boolean): string {
  const num = String(indexZeroBased + 1).padStart(4, '0')
  return isMobile
    ? `/frames/mobile/frame_${num}.webp`
    : `/frames/desktop/frame_${num}.webp`
}

export function useFramePreloader(isMobile: boolean): FramePreloaderState {
  const totalFrames = isMobile ? 120 : 240
  const framesRef = useRef<(HTMLImageElement | null)[]>([])

  const [status, setStatus] = useState({
    modeMobile: isMobile,
    firstFrameReady: false,
    loadedCount: 0,
    isComplete: false,
  })

  useEffect(() => {
    let cancelled = false
    const buffer: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null)
    framesRef.current = buffer

    let completed = 0
    let firstReady = false

    const updateProgress = (justLoadedFirst: boolean) => {
      if (cancelled) return
      completed += 1
      if (justLoadedFirst) firstReady = true
      setStatus({
        modeMobile: isMobile,
        firstFrameReady: firstReady,
        loadedCount: completed,
        isComplete: completed >= totalFrames,
      })
    }

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve()
          return
        }
        const img = new Image()
        img.decoding = 'async'
        img.onload = async () => {
          if (cancelled) {
            resolve()
            return
          }
          if (typeof img.decode === 'function') {
            try {
              await img.decode()
            } catch {
              // Ignore decode warning if image is already raster-ready
            }
          }
          buffer[idx] = img
          updateProgress(idx === 0)
          resolve()
        }
        img.onerror = () => {
          updateProgress(false)
          resolve()
        }
        img.src = getFrameUrl(idx, isMobile)
      })

    // Priority load frame 0 first for instant first-frame canvas display
    void loadSingleFrame(0).then(() => {
      if (cancelled) return
      const concurrency = isMobile ? 6 : 10
      let cursor = 1

      const runWorker = async () => {
        while (!cancelled && cursor < totalFrames) {
          const nextIdx = cursor
          cursor += 1
          await loadSingleFrame(nextIdx)
        }
      }

      for (let i = 0; i < concurrency; i += 1) {
        void runWorker()
      }
    })

    return () => {
      cancelled = true
    }
  }, [isMobile, totalFrames])

  const effective =
    status.modeMobile === isMobile
      ? status
      : {
          modeMobile: isMobile,
          firstFrameReady: false,
          loadedCount: 0,
          isComplete: false,
        }

  const progress =
    totalFrames > 0
      ? Math.min(100, Math.round((effective.loadedCount / totalFrames) * 100))
      : 100

  return {
    framesRef,
    firstFrameReady: effective.firstFrameReady,
    isComplete: effective.isComplete,
    progress,
    loadedCount: effective.loadedCount,
    totalFrames,
  }
}
