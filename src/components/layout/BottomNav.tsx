import {
  Accessibility,
  CircleUserRound,
  FileText,
  Home,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { AppTab } from '@/types'

interface BottomNavProps {
  activeTab: AppTab
  onSelectTab: (tab: AppTab) => void
  activeRequestCount?: number
}

const NAV_ITEMS: Array<{
  id: AppTab
  label: string
  icon: typeof Home
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'equipment', label: 'Equipment', icon: Accessibility },
  { id: 'requests', label: 'Requests', icon: FileText },
  { id: 'profile', label: 'Profile', icon: CircleUserRound },
]

/** Minimal 4-tab bottom navigation bar inside the mobile app shell. */
export function BottomNav({
  activeTab,
  onSelectTab,
  activeRequestCount = 0,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="shrink-0 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-4 gap-1 px-2 py-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <Button
              key={item.id}
              type="button"
              variant="ghost"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex h-auto min-h-[48px] flex-col items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[11px] hover:bg-transparent',
                isActive
                  ? 'font-medium text-primary hover:text-primary'
                  : 'font-normal text-muted-foreground hover:text-foreground',
              )}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-6 bg-primary" />
              )}
              <span className="relative flex h-6 w-8 items-center justify-center">
                <Icon
                  className="h-[19px] w-[19px]"
                  strokeWidth={isActive ? 2 : 1.5}
                />
                {item.id === 'requests' && activeRequestCount > 0 && (
                  <span className="tabular-nums absolute -right-1 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-md bg-primary px-1 text-[9px] font-medium text-primary-foreground">
                    {activeRequestCount}
                  </span>
                )}
              </span>
              <span>{item.label}</span>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}
