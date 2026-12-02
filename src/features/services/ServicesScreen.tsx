import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { ReqImage } from '@/components/layout/ReqImage'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { REQ_SERVICES } from '@/data/reqData'
import type { ScreenRoute } from '@/types'

interface ServicesScreenProps {
  onBack: () => void
  onNavigate: (route: ScreenRoute) => void
}

/** Screen 4 — Services listing for REQ's five core service lines. */
export function ServicesScreen({ onBack, onNavigate }: ServicesScreenProps) {
  return (
    <div>
      <ScreenHeader
        title="Our services"
        subtitle="Serving NH, MA & ME"
        onBack={onBack}
      />

      <div className="space-y-3.5 px-4 pt-4 pb-8">
        {REQ_SERVICES.map((service) => (
          <Card
            key={service.id}
            className="overflow-hidden rounded-md border-border bg-card"
          >
            <div className="h-40 w-full bg-muted">
              <ReqImage src={service.image} alt={service.title} />
            </div>

            <CardContent className="space-y-3 p-4">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-foreground">
                  {service.title}
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
              </div>

              <ul className="space-y-1.5">
                {service.highlights.slice(0, 3).map((item) => (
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

              <div className="flex gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onNavigate({
                      name: 'service-detail',
                      serviceId: service.id,
                    })
                  }
                  className="h-9 flex-1 rounded-md text-xs font-medium"
                >
                  View details
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    onNavigate({
                      name: 'request-flow',
                      presetType: service.requestType,
                      presetItemName: service.title,
                    })
                  }
                  className="h-9 flex-1 rounded-md text-xs font-medium"
                >
                  Request service
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
