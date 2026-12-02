import { ClipboardList, Home, Package, User } from 'lucide-react'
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
  { id: 'equipment', label: 'Equipment', icon: Package },
  { id: 'requests', label: 'Requests', icon: ClipboardList },
  { id: 'profile', label: 'Profile', icon: User },
]

/** Docked 4-tab bottom navigation bar inside the mobile app shell. */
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
      <div className="mx-auto grid max-w-2xl grid-cols-4 gap-1 px-2 py-1.5">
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
                'relative flex h-auto min-h-[48px] flex-col items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] hover:bg-transparent',
                isActive
                  ? 'font-medium text-primary hover:text-primary'
                  : 'font-normal text-muted-foreground hover:text-foreground',
              )}
            >
              <span className="relative flex h-6 w-10 items-center justify-center">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                {item.id === 'requests' && activeRequestCount > 0 && (
                  <span className="tabular-nums absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-md bg-primary px-1 text-[10px] font-medium text-primary-foreground">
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
