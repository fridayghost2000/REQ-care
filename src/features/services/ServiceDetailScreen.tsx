import { CheckCircle2, Headphones } from 'lucide-react'
import { ReqImage } from '@/components/layout/ReqImage'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { REQ_SERVICES } from '@/data/reqData'
import type { ScreenRoute } from '@/types'

interface ServiceDetailScreenProps {
  serviceId: string
  onBack: () => void
  onNavigate: (route: ScreenRoute) => void
}

/** Detailed view for a single REQ service line. */
export function ServiceDetailScreen({
  serviceId,
  onBack,
  onNavigate,
}: ServiceDetailScreenProps) {
  const service = REQ_SERVICES.find((s) => s.id === serviceId)

  if (!service) {
    return (
      <div>
        <ScreenHeader title="Service details" onBack={onBack} />
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">Service not found.</p>
          <Button onClick={onBack} size="sm" className="mt-4 rounded-md">
            Go back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <ScreenHeader title={service.title} onBack={onBack} />

      <div className="space-y-4 px-4 pt-4 pb-8">
        <div className="h-48 w-full overflow-hidden rounded-md border border-border bg-muted">
          <ReqImage src={service.image} alt={service.title} />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {service.title}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {service.fullDescription}
          </p>
        </div>

        <Card className="rounded-md border-border bg-card">
          <CardContent className="space-y-2.5 p-4">
            <h3 className="text-xs font-semibold text-foreground">
              What&apos;s included
            </h3>
            <ul className="space-y-2">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                    strokeWidth={1.75}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Button
          type="button"
          onClick={() =>
            onNavigate({
              name: 'request-flow',
              presetType: service.requestType,
              presetItemName: service.title,
            })
          }
          className="h-11 w-full rounded-md text-xs font-medium"
        >
          Request service
        </Button>

        <Card className="rounded-md border-border bg-card">
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="flex items-center gap-2.5">
              <Headphones
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.75}
              />
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Questions about {service.title}?
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Reach our NH, MA, or ME offices
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onNavigate({ name: 'support' })}
              className="h-8 rounded-md text-xs font-medium text-primary"
            >
              Contact REQ
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
