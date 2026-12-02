import { useEffect, useState } from 'react'

export interface ViewportState {
  width: number
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  isNative: boolean
}

/** Tracks viewport width so mobile/tablet render edge-to-edge and desktop renders in a mobile frame. */
export function useViewport(): ViewportState {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 390,
  )

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return {
    width,
    isMobile: width <= 480,
    isTablet: width > 480 && width <= 1200,
    isDesktop: width > 1200,
    isNative: width <= 1200,
  }
}
