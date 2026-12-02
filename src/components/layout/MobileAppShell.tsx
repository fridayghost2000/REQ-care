import { useState, type ReactNode, type RefObject } from 'react'
import { useViewport } from '@/hooks/useViewport'
import { PhoneFrame } from './PhoneFrame'
import { PortalContainerProvider } from './PortalContainerContext'

interface MobileAppShellProps {
  children: ReactNode
  bottomNav?: ReactNode
  scrollRef?: RefObject<HTMLDivElement | null>
}

/**
 * Responsive mobile-first app shell:
 * - Mobile & Tablet (<= 1200px): Edge-to-edge native mobile app viewport.
 * - Desktop (> 1200px): Centered mobile device frame on a neutral slate backdrop.
 */
export function MobileAppShell({
  children,
  bottomNav,
  scrollRef,
}: MobileAppShellProps) {
  const { isNative } = useViewport()
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(
    null,
  )

  const innerContent = (
    <PortalContainerProvider value={portalContainer}>
      <div
        ref={setPortalContainer}
        className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-background text-foreground"
      >
        <div
          ref={scrollRef}
          className="no-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-none"
        >
          <div className="mx-auto w-full max-w-2xl">{children}</div>
        </div>
        {bottomNav}
      </div>
    </PortalContainerProvider>
  )

  if (isNative) {
    return (
      <div className="fixed inset-0 flex h-full w-full flex-col overflow-hidden overscroll-none bg-background">
        {innerContent}
      </div>
    )
  }

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-6"
      style={{
        background:
          'radial-gradient(ellipse at 50% 30%, #F7F7F8 0%, #EFEFEF 55%, #E5E5E7 100%)',
      }}
    >
      <PhoneFrame>{innerContent}</PhoneFrame>
    </div>
  )
}
