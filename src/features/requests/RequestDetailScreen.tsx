import { Check, Clock, Headphones } from 'lucide-react'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { CustomerRequest, ScreenRoute } from '@/types'
import { getStatusBadgeClass } from './MyRequestsScreen'

interface RequestDetailScreenProps {
  request?: CustomerRequest
  onBack: () => void
  onNavigate: (route: ScreenRoute) => void
}

/** Individual request detail screen with clean status timeline. */
export function RequestDetailScreen({
  request,
  onBack,
  onNavigate,
}: RequestDetailScreenProps) {
  if (!request) {
    return (
      <div>
        <ScreenHeader title="Request details" onBack={onBack} />
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">Request not found.</p>
          <Button onClick={onBack} size="sm" className="mt-4 rounded-md">
            Go back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <ScreenHeader
        title={request.referenceNumber}
        subtitle={request.type}
        onBack={onBack}
      />

      <div className="space-y-4 px-4 pt-4 pb-8">
        <Card className="rounded-md border-border bg-card">
          <CardContent className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-sm font-semibold text-foreground">
                {request.itemName}
              </h2>
              <Badge
                variant="outline"
                className={cn(
                  'shrink-0 text-[11px] font-medium',
                  getStatusBadgeClass(request.status),
                )}
              >
                {request.status}
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {request.description}
            </p>
            <div className="grid grid-cols-2 gap-2 rounded-md border border-border bg-background p-3 text-xs">
              <div>
                <span className="text-muted-foreground">Submitted:</span>{' '}
                <strong className="font-medium text-foreground">
                  {request.submittedDate}
                </strong>
              </div>
              <div>
                <span className="text-muted-foreground">Location:</span>{' '}
                <strong className="font-medium text-foreground">
                  {request.cityState}
                </strong>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visual Timeline */}
        <Card className="rounded-md border-border bg-card">
          <CardContent className="space-y-4 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-foreground">
                Request timeline
              </h3>
              <span className="text-[11px] text-muted-foreground">
                Demo workflow
              </span>
            </div>

            <div className="space-y-3.5">
              {request.timeline.map((step, index) => {
                const isLast = index === request.timeline.length - 1
                return (
                  <div key={step.label} className="relative flex gap-3">
                    {!isLast && (
                      <div
                        className={cn(
                          'absolute left-3.5 top-7 h-[calc(100%-0.5rem)] w-px',
                          step.completed ? 'bg-primary' : 'bg-border',
                        )}
                      />
                    )}
                    <div
                      className={cn(
                        'relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border',
                        step.completed
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground',
                      )}
                    >
                      {step.completed ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      ) : (
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      )}
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-foreground">
                          {step.label}
                        </p>
                        {step.timestamp && (
                          <span className="tabular-nums text-[11px] text-muted-foreground">
                            {step.timestamp}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Button
          type="button"
          variant="outline"
          onClick={() => onNavigate({ name: 'support' })}
          className="h-10 w-full rounded-md bg-card text-xs font-medium"
        >
          <Headphones className="mr-2 h-3.5 w-3.5" strokeWidth={1.75} />
          Contact REQ about this request
        </Button>
      </div>
    </div>
  )
}
