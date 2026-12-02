import { ArrowLeft, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  unreadCount?: number
  onOpenNotifications?: () => void
}

/** Quiet, minimal top header for sub-screens and detail views. */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  unreadCount = 0,
  onOpenNotifications,
}: ScreenHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onBack}
              aria-label="Go back"
              className="h-9 w-9 shrink-0 rounded-md text-foreground hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          )}
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-xs text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {onOpenNotifications && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onOpenNotifications}
            aria-label="Open notifications"
            className="relative h-9 w-9 shrink-0 rounded-md text-foreground hover:bg-muted"
          >
            <Bell className="h-4 w-4" strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-md bg-primary" />
            )}
          </Button>
        )}
      </div>
    </header>
  )
}
