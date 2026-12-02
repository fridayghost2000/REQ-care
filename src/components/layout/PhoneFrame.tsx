import type { ReactNode } from 'react'

interface PhoneFrameProps {
  children: ReactNode
}

/** Realistic mobile device frame used on desktop viewports (> 1200px). */
export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div
      className="relative shrink-0 select-none"
      style={{
        width: 380,
        height: 'min(780px, calc(100vh - 48px))',
        background:
          'linear-gradient(150deg, #3f3f46 0%, #18181b 50%, #09090b 100%)',
        borderRadius: 46,
        padding: 8,
        boxShadow:
          '0 0 0 1px rgba(0, 0, 0, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 24px 60px -16px rgba(15, 23, 42, 0.24)',
      }}
    >
      <div className="absolute -left-[2.5px] top-[130px] h-[22px] w-[2.5px] rounded-l-[2px] bg-[#3f3f46]" />
      <div className="absolute -left-[2.5px] top-[165px] h-[44px] w-[2.5px] rounded-l-[2px] bg-[#3f3f46]" />
      <div className="absolute -left-[2.5px] top-[220px] h-[44px] w-[2.5px] rounded-l-[2px] bg-[#3f3f46]" />
      <div className="absolute -right-[2.5px] top-[174px] h-[64px] w-[2.5px] rounded-r-[2px] bg-[#3f3f46]" />

      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[40px] bg-background">
        {children}
      </div>
    </div>
  )
}
