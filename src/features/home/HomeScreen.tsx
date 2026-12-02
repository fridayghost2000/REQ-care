import {
  ArrowRight,
  Bell,
  CalendarClock,
  ChevronRight,
  ClipboardPlus,
  Headphones,
  RefreshCw,
  Search,
  Wrench,
} from 'lucide-react'
import { useState } from 'react'
import { ReqImage } from '@/components/layout/ReqImage'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  EQUIPMENT_CATEGORIES,
  REQ_BRAND,
  REQ_EQUIPMENT,
  REQ_SERVICES,
  SAMPLE_CUSTOMER,
} from '@/data/reqData'
import type { EquipmentCategory, RequestType, ScreenRoute } from '@/types'

interface HomeScreenProps {
  onNavigate: (route: ScreenRoute) => void
  onOpenNotifications: () => void
  unreadCount: number
}

/** Screen 1 — Minimal, presale-ready customer Home screen for REQ Care. */
export function HomeScreen({
  onNavigate,
  onOpenNotifications,
  unreadCount,
}: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const popularEquipment = REQ_EQUIPMENT.filter((item) => item.isPopular)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNavigate({
      name: 'equipment',
      initialCategory: 'All Equipment',
      initialQuery: searchQuery.trim(),
    })
  }

  const quickActions: Array<{
    label: string
    sublabel: string
    icon: typeof ClipboardPlus
    type: RequestType
  }> = [
    {
      label: 'Request quote',
      sublabel: 'Equipment & rehab',
      icon: ClipboardPlus,
      type: 'Equipment',
    },
    {
      label: 'Rent equipment',
      sublabel: 'Short-term mobility',
      icon: CalendarClock,
      type: 'Equipment Rental',
    },
    {
      label: 'Resupply order',
      sublabel: 'Enteral, urological',
      icon: RefreshCw,
      type: 'Medical Supply Resupply',
    },
    {
      label: 'Repair & PMI',
      sublabel: 'Maintenance visit',
      icon: Wrench,
      type: 'Repair / Maintenance',
    },
  ]

  return (
    <div className="space-y-6 px-4 pt-4 pb-6">
      {/* Top Bar: REQ Branding + Notifications */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={REQ_BRAND.logoUrl}
            alt={REQ_BRAND.companyName}
            className="h-8 w-auto shrink-0 object-contain"
          />
          <div className="min-w-0">
            <span className="block text-sm font-semibold text-foreground">
              {REQ_BRAND.appName}
            </span>
            <p className="truncate text-xs text-muted-foreground">
              {SAMPLE_CUSTOMER.name} · {SAMPLE_CUSTOMER.cityState}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="relative h-9 w-9 shrink-0 rounded-md bg-card"
        >
          <Bell className="h-4 w-4" strokeWidth={1.75} />
          {unreadCount > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-md bg-primary" />
          )}
        </Button>
      </header>

      {/* Search Equipment */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          strokeWidth={1.75}
        />
        <Input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search wheelchairs, scooters, lifts, beds..."
          aria-label="Search equipment"
          className="h-11 rounded-md bg-card pl-10 pr-20 text-sm"
        />
        <Button
          type="submit"
          size="sm"
          className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-md px-3 text-xs font-medium"
        >
          Search
        </Button>
      </form>

      {/* Hero Card featuring real REQ photography */}
      <Card className="overflow-hidden rounded-md border-border bg-card pt-0">
        <div className="relative h-40 w-full bg-muted">
          <ReqImage
            src="/images/req/req-services.webp"
            alt="Pediatric mobility care at Rehabilitation Equipment Associates"
          />
        </div>
        <CardContent className="space-y-3 p-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-primary">
              Serving {REQ_BRAND.serviceArea}
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {REQ_BRAND.tagline}
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Home medical equipment, complex rehabilitation, home
              modifications, rentals, and medical supply resupply.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() => onNavigate({ name: 'equipment' })}
              className="h-10 flex-1 rounded-md text-xs font-medium"
            >
              Explore equipment
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onNavigate({ name: 'services' })}
              className="h-10 rounded-md text-xs font-medium"
            >
              Services
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Presale Customer Actions */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-foreground">
          Customer actions
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Button
                key={action.label}
                type="button"
                variant="outline"
                onClick={() =>
                  onNavigate({
                    name: 'request-flow',
                    presetType: action.type,
                  })
                }
                className="flex h-auto items-start justify-start gap-2.5 rounded-md bg-card p-3 text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:bg-muted/60"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    {action.label}
                  </p>
                  <p className="truncate text-[11px] font-normal text-muted-foreground">
                    {action.sublabel}
                  </p>
                </div>
              </Button>
            )
          })}
        </div>
      </section>

      {/* Browse Categories */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Equipment categories
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'equipment' })}
            className="text-xs font-medium text-primary hover:underline"
          >
            View all
          </button>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {EQUIPMENT_CATEGORIES.filter((c) => c !== 'All Equipment').map(
            (category: EquipmentCategory) => (
              <Button
                key={category}
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  onNavigate({ name: 'equipment', initialCategory: category })
                }
                className="h-8 shrink-0 rounded-md bg-card px-3 text-xs font-normal"
              >
                {category}
              </Button>
            ),
          )}
        </div>
      </section>

      {/* Our Services */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Our services
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'services' })}
            className="inline-flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
          >
            All services
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
          {REQ_SERVICES.map((service) => (
            <Card
              key={service.id}
              onClick={() =>
                onNavigate({ name: 'service-detail', serviceId: service.id })
              }
              className="w-56 shrink-0 cursor-pointer overflow-hidden rounded-md border-border bg-card transition-colors hover:bg-muted/30"
            >
              <div className="h-28 w-full overflow-hidden bg-muted">
                <ReqImage src={service.image} alt={service.title} />
              </div>
              <CardContent className="space-y-1 p-3">
                <h3 className="truncate text-xs font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Equipment */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Featured equipment
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'equipment' })}
            className="inline-flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
          >
            Catalog
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-2.5">
          {popularEquipment.slice(0, 4).map((item) => (
            <Card
              key={item.id}
              onClick={() =>
                onNavigate({ name: 'equipment-detail', equipmentId: item.id })
              }
              className="cursor-pointer overflow-hidden rounded-md border-border bg-card p-0 transition-colors hover:bg-muted/40"
            >
              <CardContent className="flex w-full items-center gap-3 p-3 text-left">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                  <ReqImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.category}
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {item.category}
                  </p>
                  <h3 className="truncate text-xs font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {item.shortDescription}
                  </p>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  strokeWidth={1.75}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Support & CareCredit */}
      <Card className="rounded-md border-border bg-card">
        <CardContent className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Headphones
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.75}
              />
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Branches in NH, MA &amp; ME
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Manchester HQ · Haverhill · Lewiston
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onNavigate({ name: 'support' })}
              className="h-8 rounded-md text-xs font-medium"
            >
              Contact REQ
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>CareCredit financing information available via REQ</span>
            <a
              href={REQ_BRAND.careCreditUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary hover:underline"
            >
              reqinc.com
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
