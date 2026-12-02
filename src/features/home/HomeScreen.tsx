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

/** Screen 1 — Ultra-minimal customer Home screen for REQ Care. */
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
    icon: typeof ClipboardPlus
    type: RequestType
    iconClass: string
  }> = [
    {
      label: 'Request quote',
      icon: ClipboardPlus,
      type: 'Equipment',
      iconClass: 'bg-[#EFF6FF] text-[#0B4A8F]',
    },
    {
      label: 'Rent equipment',
      icon: CalendarClock,
      type: 'Equipment Rental',
      iconClass: 'bg-[#F0FDFA] text-[#0D9488]',
    },
    {
      label: 'Resupply order',
      icon: RefreshCw,
      type: 'Medical Supply Resupply',
      iconClass: 'bg-[#ECFDF5] text-[#059669]',
    },
    {
      label: 'Repair & PMI',
      icon: Wrench,
      type: 'Repair / Maintenance',
      iconClass: 'bg-[#EEF2FF] text-[#4F46E5]',
    },
  ]

  return (
    <div className="space-y-6 px-4 pt-4 pb-6">
      {/* Top Bar */}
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
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-md bg-primary" />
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
          className="h-10 rounded-md bg-card pl-10 pr-20 text-sm"
        />
        <Button
          type="submit"
          size="sm"
          className="absolute right-1 top-1/2 h-8 -translate-y-1/2 rounded-md px-3 text-xs font-medium"
        >
          Search
        </Button>
      </form>

      {/* Hero Card */}
      <Card className="overflow-hidden rounded-md border-border bg-card pt-0">
        <div className="h-40 w-full bg-muted">
          <ReqImage
            src="/images/req/req-services.webp"
            alt="Pediatric mobility care at Rehabilitation Equipment Associates"
          />
        </div>
        <CardContent className="space-y-3 p-4">
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-[#0D9488]">
              Serving {REQ_BRAND.serviceArea}
            </p>
            <h1 className="font-heading text-[19px] font-semibold tracking-tight text-foreground">
              {REQ_BRAND.tagline}
            </h1>
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              Home medical equipment, complex rehab, home modifications,
              rentals, and resupply across NH, MA, and ME.
            </p>
          </div>
          <div className="flex gap-2 pt-0.5">
            <Button
              type="button"
              onClick={() => onNavigate({ name: 'equipment' })}
              className="h-10 flex-1 rounded-md text-[13px] font-medium"
            >
              Explore equipment
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onNavigate({ name: 'services' })}
              className="h-10 rounded-md border-black/8 bg-[#F4F4F5] px-4 text-[13px] font-medium text-foreground hover:bg-[#EAEAEF]"
            >
              Services
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-semibold text-muted-foreground">
          Quick actions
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
                className="flex h-11 items-center justify-start gap-2.5 rounded-md border-black/8 bg-card px-2.5 text-left text-[12px] font-medium shadow-[0_1px_2px_rgba(23,23,23,0.04)] hover:bg-[#F4F4F5]"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${action.iconClass}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="truncate text-foreground">{action.label}</span>
              </Button>
            )
          })}
        </div>
      </section>

      {/* Browse Categories */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-muted-foreground">
            Categories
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
          <h2 className="text-xs font-semibold text-muted-foreground">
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
              className="w-52 shrink-0 cursor-pointer overflow-hidden rounded-md border-border bg-card pt-0 transition-colors hover:bg-muted/30"
            >
              <div className="h-24 w-full overflow-hidden bg-muted">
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

      {/* Featured Equipment */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-muted-foreground">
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
                  <p className="text-[11px] text-muted-foreground">
                    {item.category}
                  </p>
                  <h3 className="truncate text-xs font-semibold text-foreground">
                    {item.name}
                  </h3>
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

      {/* Support */}
      <Card className="rounded-md border-[#CCFBF1] bg-[#F0FDFA]">
        <CardContent className="flex items-center justify-between gap-3 p-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#CCFBF1] text-[#0F766E]">
              <Headphones className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-xs font-semibold text-foreground">Need help?</p>
              <p className="text-[11px] text-[#0F766E]">
                NH, MA &amp; ME branches
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigate({ name: 'support' })}
            className="h-8 rounded-md border-[#99F6E4] bg-card text-xs font-medium text-[#0F766E] hover:bg-[#CCFBF1]/40"
          >
            Contact REQ
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
