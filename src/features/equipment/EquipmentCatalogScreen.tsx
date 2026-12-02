import { ChevronRight, Info, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ReqImage } from '@/components/layout/ReqImage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { EQUIPMENT_CATEGORIES, REQ_EQUIPMENT } from '@/data/reqData'
import { cn } from '@/lib/utils'
import type { EquipmentCategory, ScreenRoute } from '@/types'

interface EquipmentCatalogScreenProps {
  initialCategory?: EquipmentCategory
  initialQuery?: string
  onNavigate: (route: ScreenRoute) => void
}

type SortOption = 'featured' | 'az'

/** Screen 2 — Minimal product discovery and inquiry catalog for REQ equipment. */
export function EquipmentCatalogScreen({
  initialCategory = 'All Equipment',
  initialQuery = '',
  onNavigate,
}: EquipmentCatalogScreenProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<EquipmentCategory>(initialCategory)
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [rentalOnly, setRentalOnly] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)

  const filteredEquipment = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const list = REQ_EQUIPMENT.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Equipment' ||
        item.category === selectedCategory
      const matchesRental = !rentalOnly || item.isRentable
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      return matchesCategory && matchesRental && matchesQuery
    })

    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    return [...list].sort((a, b) => Number(!!b.isPopular) - Number(!!a.isPopular))
  }, [selectedCategory, searchQuery, sortBy, rentalOnly])

  const resetFilters = () => {
    setSelectedCategory('All Equipment')
    setSearchQuery('')
    setSortBy('featured')
    setRentalOnly(false)
  }

  return (
    <div className="space-y-4 px-4 pt-4 pb-6">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Equipment
          </h1>
          <p className="text-xs text-muted-foreground">
            Mobility, complex rehab, and home care discovery
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => setFilterOpen(true)}
          aria-label="Filter and sort equipment"
          className="h-9 w-9 rounded-md bg-card"
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
        </Button>

        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetContent side="bottom" className="rounded-md bg-card">
            <SheetHeader>
              <SheetTitle>Filter &amp; sort</SheetTitle>
              <SheetDescription>
                Refine REQ equipment discovery results.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-4 py-3">
              <div className="space-y-2">
                <p className="text-xs font-medium text-foreground">Sort by</p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={sortBy === 'featured' ? 'default' : 'outline'}
                    onClick={() => setSortBy('featured')}
                    className="rounded-md text-xs"
                  >
                    Popular first
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={sortBy === 'az' ? 'default' : 'outline'}
                    onClick={() => setSortBy('az')}
                    className="rounded-md text-xs"
                  >
                    Name (A–Z)
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div>
                  <p className="text-xs font-medium text-foreground">
                    Rental-eligible only
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Show equipment REQ lists for short-term rental
                  </p>
                </div>
                <Switch
                  checked={rentalOnly}
                  onCheckedChange={setRentalOnly}
                  aria-label="Filter rental eligible equipment"
                />
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="w-full rounded-md text-xs"
              >
                Reset filters
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          strokeWidth={1.75}
        />
        <Input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search equipment or category..."
          aria-label="Search equipment catalog"
          className="h-10 rounded-md bg-card pl-10 text-sm"
        />
      </div>

      {/* Category Chips */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {EQUIPMENT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category
          return (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={isSelected ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'h-8 shrink-0 rounded-md px-3 text-xs font-medium',
                !isSelected && 'bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {category}
            </Button>
          )
        })}
      </div>

      {/* Discovery Notice */}
      <div className="flex items-start gap-2.5 rounded-md border border-border bg-card p-3 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
        <p>
          REQ&apos;s online catalog is coming soon. Browse categories below and
          request a quote or rental inquiry from our team.
        </p>
      </div>

      {/* Product Cards */}
      {filteredEquipment.length === 0 ? (
        <Card className="rounded-md border-border bg-card p-6 text-center">
          <div className="mx-auto max-w-xs space-y-3">
            <h2 className="text-sm font-semibold text-foreground">
              No matching equipment found
            </h2>
            <p className="text-xs text-muted-foreground">
              Try adjusting your search or filter, or contact REQ for help.
            </p>
            <div className="flex justify-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="rounded-md text-xs"
              >
                Reset
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => onNavigate({ name: 'support' })}
                className="rounded-md text-xs"
              >
                Contact REQ
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredEquipment.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden rounded-md border-border bg-card"
            >
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'equipment-detail', equipmentId: item.id })
                }
                className="flex w-full flex-col text-left"
              >
                <div className="relative h-44 w-full overflow-hidden bg-muted">
                  <ReqImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.category}
                  />
                </div>

                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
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
                    <ChevronRight
                      className="h-4 w-4 text-muted-foreground"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {item.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.shortDescription}
                  </p>
                </CardContent>
              </button>

              <div className="border-t border-border px-4 py-2.5">
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    onNavigate({
                      name: 'request-flow',
                      presetType: 'Equipment',
                      presetItemName: item.name,
                    })
                  }
                  className="h-9 w-full rounded-md text-xs font-medium"
                >
                  Request a quote
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
