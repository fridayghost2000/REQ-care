import { ChevronRight, ClipboardList, Plus } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import type { CustomerRequest, RequestStatus, ScreenRoute } from '@/types'

interface MyRequestsScreenProps {
  requests: CustomerRequest[]
  onNavigate: (route: ScreenRoute) => void
}

type FilterTab = 'all' | 'active' | 'completed'

export function getStatusBadgeClass(status: RequestStatus): string {
  switch (status) {
    case 'Completed':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700'
    case 'Assessment Scheduled':
    case 'Scheduled':
      return 'border-blue-200 bg-blue-50 text-primary'
    case 'Information Required':
      return 'border-amber-200 bg-amber-50 text-amber-700'
    default:
      return 'border-border bg-muted text-foreground'
  }
}

/** Screen 6 — Customer request tracking screen with All / Active / Completed filters. */
export function MyRequestsScreen({
  requests,
  onNavigate,
}: MyRequestsScreenProps) {
  const [filter, setFilter] = useState<FilterTab>('all')

  const filteredRequests = requests.filter((req) => {
    if (filter === 'completed') return req.status === 'Completed'
    if (filter === 'active') return req.status !== 'Completed'
    return true
  })

  return (
    <div className="space-y-4 px-4 pt-4 pb-6">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-[18px] font-semibold tracking-tight text-foreground">
            My requests
          </h1>
          <p className="mt-0.5 text-[12px] text-muted-foreground">
            Equipment, rental, repair, and resupply inquiries
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => onNavigate({ name: 'request-flow' })}
          className="h-9 rounded-md px-3 text-xs font-medium"
        >
          <Plus className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
          New
        </Button>
      </header>

      <Tabs
        value={filter}
        onValueChange={(value) => setFilter(value as FilterTab)}
      >
        <TabsList className="grid w-full grid-cols-3 rounded-md bg-muted p-1">
          <TabsTrigger value="all" className="rounded-md text-xs font-medium">
            All ({requests.length})
          </TabsTrigger>
          <TabsTrigger value="active" className="rounded-md text-xs font-medium">
            Active ({requests.filter((r) => r.status !== 'Completed').length})
          </TabsTrigger>
          <TabsTrigger
            value="completed"
            className="rounded-md text-xs font-medium"
          >
            Completed ({requests.filter((r) => r.status === 'Completed').length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {filteredRequests.length === 0 ? (
        <Card className="rounded-md border-border bg-card p-6 text-center">
          <div className="mx-auto max-w-xs space-y-3">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
              <ClipboardList className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h2 className="text-sm font-semibold text-foreground">
              No requests in this view
            </h2>
            <p className="text-xs text-muted-foreground">
              Submit an equipment, rental, repair, or resupply inquiry to track
              it here.
            </p>
            <Button
              type="button"
              size="sm"
              onClick={() => onNavigate({ name: 'request-flow' })}
              className="rounded-md text-xs"
            >
              Start a request
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {filteredRequests.map((req) => (
            <Card
              key={req.id}
              onClick={() =>
                onNavigate({ name: 'request-detail', requestId: req.id })
              }
              className="cursor-pointer rounded-md border-border bg-card transition-colors hover:bg-muted/30"
            >
              <CardContent className="space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-0.5">
                    <span className="tabular-nums text-[11px] font-medium text-muted-foreground">
                      {req.referenceNumber} · {req.type}
                    </span>
                    <h2 className="truncate text-sm font-semibold text-foreground">
                      {req.itemName}
                    </h2>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'shrink-0 text-[11px] font-medium',
                      getStatusBadgeClass(req.status),
                    )}
                  >
                    {req.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-2.5 text-xs">
                  <span className="text-muted-foreground">
                    Submitted {req.submittedDate}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-medium text-primary">
                    View details
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
