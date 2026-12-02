import { CheckCircle2, Headphones, Info } from 'lucide-react'
import { useState } from 'react'
import { ReqImage } from '@/components/layout/ReqImage'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { REQ_BRAND, REQ_EQUIPMENT } from '@/data/reqData'
import { cn } from '@/lib/utils'
import type { ScreenRoute } from '@/types'

interface EquipmentDetailScreenProps {
  equipmentId: string
  onBack: () => void
  onNavigate: (route: ScreenRoute) => void
}

/** Screen 3 — Equipment Details screen with verified rental rates & inquiry CTAs. */
export function EquipmentDetailScreen({
  equipmentId,
  onBack,
  onNavigate,
}: EquipmentDetailScreenProps) {
  const item = REQ_EQUIPMENT.find((e) => e.id === equipmentId)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0)

  if (!item) {
    return (
      <div>
        <ScreenHeader title="Equipment details" onBack={onBack} />
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">
            Equipment item not found.
          </p>
          <Button onClick={onBack} size="sm" className="mt-4 rounded-md">
            Go back
          </Button>
        </div>
      </div>
    )
  }

  const photos =
    item.gallery && item.gallery.length > 0
      ? item.gallery
      : item.image
        ? [item.image]
        : []
  const activePhoto = photos[selectedPhotoIndex] ?? item.image

  return (
    <div>
      <ScreenHeader title={item.category} onBack={onBack} />

      <div className="space-y-4 px-4 pt-4 pb-8">
        {/* Main Photograph */}
        <div className="overflow-hidden rounded-md border border-border bg-card">
          <div className="h-56 w-full overflow-hidden bg-muted">
            <ReqImage
              src={activePhoto}
              alt={item.name}
              fallbackLabel={item.category}
            />
          </div>

          {photos.length > 1 && (
            <div className="flex gap-2 border-t border-border p-2.5">
              {photos.map((photo, idx) => (
                <button
                  key={`${photo}-${idx}`}
                  type="button"
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className={cn(
                    'h-14 w-16 overflow-hidden rounded-md border transition-opacity',
                    selectedPhotoIndex === idx
                      ? 'border-primary opacity-100'
                      : 'border-border opacity-60 hover:opacity-100',
                  )}
                >
                  <ReqImage src={photo} alt={`${item.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Title & Category */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary" className="text-[11px] font-medium">
              {item.category}
            </Badge>
            {item.isRentable && (
              <Badge
                variant="outline"
                className="border-emerald-200 bg-emerald-50 text-[11px] font-medium text-emerald-700"
              >
                Rental available
              </Badge>
            )}
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {item.name}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {item.shortDescription}
          </p>
        </div>

        {/* Verified Rental Rate Reference (only for rental-eligible items) */}
        {item.isRentable && item.rentalRateNote && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-1.5 p-4">
              <p className="text-xs font-semibold text-foreground">
                Published rental rate
              </p>
              <p className="tabular-nums text-sm font-semibold text-primary">
                {item.rentalRateNote}
              </p>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {REQ_BRAND.rentalDisclaimer}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Supported Highlights */}
        {item.features.length > 0 && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-2.5 p-4">
              <h3 className="text-xs font-semibold text-foreground">
                Key highlights
              </h3>
              <ul className="space-y-2">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                      strokeWidth={1.75}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Purchase / Insurance Guidance */}
        <div className="flex items-start gap-2.5 rounded-md border border-border bg-card p-3.5 text-xs text-muted-foreground">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
            strokeWidth={1.75}
          />
          <p>
            Purchase pricing, insurance coverage, and availability depend on
            individual requirements. Request a quote or contact REQ for
            confirmation.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <Button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'request-flow',
                presetType: 'Equipment',
                presetItemName: item.name,
              })
            }
            className="h-11 w-full rounded-md text-xs font-medium"
          >
            Request a quote
          </Button>

          {item.isRentable && (
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                onNavigate({
                  name: 'request-flow',
                  presetType: 'Equipment Rental',
                  presetItemName: item.name,
                })
              }
              className="h-11 w-full rounded-md bg-card text-xs font-medium"
            >
              Request rental
            </Button>
          )}
        </div>

        {/* Need Help? */}
        <Card className="rounded-md border-border bg-card">
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="flex items-center gap-2.5">
              <Headphones
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.75}
              />
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Need help?
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Speak with an REQ specialist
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
