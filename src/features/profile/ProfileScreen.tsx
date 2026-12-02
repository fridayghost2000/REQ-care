import {
  Bell,
  CalendarClock,
  ChevronRight,
  ClipboardList,
  Headphones,
  Info,
  LogOut,
  MapPin,
  Package,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { REQ_BRAND, SAMPLE_CUSTOMER } from '@/data/reqData'
import type { ScreenRoute } from '@/types'

interface ProfileScreenProps {
  onNavigate: (route: ScreenRoute) => void
}

type ProfileSheetType =
  | 'personal'
  | 'addresses'
  | 'equipment'
  | 'rentals'
  | 'notifications'
  | 'about'
  | null

/** Screen 7 — Minimal customer Profile screen using shadcn components. */
export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [activeSheet, setActiveSheet] = useState<ProfileSheetType>(null)
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [smsAlerts, setSmsAlerts] = useState(false)
  const [loggedOutNotice, setLoggedOutNotice] = useState(false)

  const menuGroups = [
    [
      {
        label: 'Personal information',
        icon: User,
        onClick: () => setActiveSheet('personal'),
      },
      {
        label: 'Saved addresses',
        icon: MapPin,
        onClick: () => setActiveSheet('addresses'),
      },
      {
        label: 'My equipment',
        icon: Package,
        onClick: () => setActiveSheet('equipment'),
      },
      {
        label: 'My rentals',
        icon: CalendarClock,
        onClick: () => setActiveSheet('rentals'),
      },
      {
        label: 'My requests',
        icon: ClipboardList,
        onClick: () => onNavigate({ name: 'requests' }),
      },
    ],
    [
      {
        label: 'Notifications',
        icon: Bell,
        onClick: () => setActiveSheet('notifications'),
      },
      {
        label: 'Support & help',
        icon: Headphones,
        onClick: () => onNavigate({ name: 'support' }),
      },
      {
        label: 'About REQ',
        icon: Info,
        onClick: () => setActiveSheet('about'),
      },
    ],
  ]

  return (
    <div className="space-y-4 px-4 pt-4 pb-8">
      <header>
        <h1 className="text-lg font-semibold tracking-tight text-foreground">
          Profile
        </h1>
      </header>

      {/* Customer Summary Card */}
      <Card className="rounded-md border-border bg-card">
        <CardContent className="flex items-center gap-3.5 p-4">
          <Avatar className="h-12 w-12 border border-border">
            <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
              JA
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-sm font-semibold text-foreground">
                {SAMPLE_CUSTOMER.name}
              </h2>
              <Badge variant="secondary" className="text-[10px] font-medium">
                Sample
              </Badge>
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {SAMPLE_CUSTOMER.email}
            </p>
          </div>
        </CardContent>
      </Card>

      {loggedOutNotice && (
        <div className="rounded-md border border-border bg-card p-3.5 text-xs text-muted-foreground">
          Demo session signed out. Select any tab to continue exploring.
        </div>
      )}

      {/* Menu Sections */}
      {menuGroups.map((group, idx) => (
        <Card
          key={idx}
          className="overflow-hidden rounded-md border-border bg-card"
        >
          <CardContent className="divide-y divide-border p-0">
            {group.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.label}
                  type="button"
                  variant="ghost"
                  onClick={item.onClick}
                  className="flex h-auto min-h-[48px] w-full items-center justify-between rounded-md px-4 py-2.5 text-left hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className="h-4 w-4 text-muted-foreground"
                      strokeWidth={1.75}
                    />
                    <span className="text-xs font-medium text-foreground">
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 text-muted-foreground"
                    strokeWidth={1.75}
                  />
                </Button>
              )
            })}
          </CardContent>
        </Card>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={() => setLoggedOutNotice(true)}
        className="h-10 w-full rounded-md bg-card text-xs font-medium text-destructive hover:bg-rose-50 hover:text-destructive"
      >
        <LogOut className="mr-2 h-3.5 w-3.5" strokeWidth={1.75} />
        Logout
      </Button>

      <Sheet
        open={activeSheet !== null}
        onOpenChange={(open) => !open && setActiveSheet(null)}
      >
        <SheetContent side="bottom" className="rounded-md bg-card">
          {activeSheet === 'personal' && (
            <>
              <SheetHeader>
                <SheetTitle>Personal information</SheetTitle>
                <SheetDescription>
                  Sample customer details for prototype demonstration.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-2.5 py-3 text-xs">
                <div className="rounded-md border border-border bg-background p-3">
                  <p className="text-muted-foreground">Full name</p>
                  <p className="font-medium text-foreground">
                    {SAMPLE_CUSTOMER.name}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-background p-3">
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">
                    {SAMPLE_CUSTOMER.email}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-background p-3">
                  <p className="text-muted-foreground">Phone</p>
                  <p className="tabular-nums font-medium text-foreground">
                    {SAMPLE_CUSTOMER.phone}
                  </p>
                </div>
              </div>
            </>
          )}

          {activeSheet === 'addresses' && (
            <>
              <SheetHeader>
                <SheetTitle>Saved addresses</SheetTitle>
                <SheetDescription>
                  Sample delivery and service address.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-2.5 py-3">
                {SAMPLE_CUSTOMER.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-md border border-border bg-background p-3.5 text-xs"
                  >
                    <p className="font-semibold text-foreground">
                      {addr.label}
                    </p>
                    <p className="text-muted-foreground">{addr.street}</p>
                    <p className="text-muted-foreground">{addr.cityStateZip}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSheet === 'equipment' && (
            <>
              <SheetHeader>
                <SheetTitle>My equipment</SheetTitle>
                <SheetDescription>
                  Sample equipment record for prototype demonstration.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-2.5 py-3">
                {SAMPLE_CUSTOMER.myEquipment.map((eq) => (
                  <div
                    key={eq.id}
                    className="rounded-md border border-border bg-background p-3.5 text-xs"
                  >
                    <p className="font-semibold text-foreground">{eq.name}</p>
                    <p className="text-primary">{eq.category}</p>
                    <p className="mt-1 text-muted-foreground">{eq.note}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSheet === 'rentals' && (
            <>
              <SheetHeader>
                <SheetTitle>My rentals</SheetTitle>
                <SheetDescription>
                  Sample rental summary for prototype demonstration.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-2.5 py-3">
                {SAMPLE_CUSTOMER.myRentals.map((rent) => (
                  <div
                    key={rent.id}
                    className="rounded-md border border-border bg-background p-3.5 text-xs"
                  >
                    <p className="font-semibold text-foreground">{rent.name}</p>
                    <p className="font-medium text-emerald-700">
                      {rent.status}
                    </p>
                    <p className="mt-1 text-muted-foreground">{rent.note}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSheet === 'notifications' && (
            <>
              <SheetHeader>
                <SheetTitle>Notification preferences</SheetTitle>
                <SheetDescription>
                  Manage updates for your REQ requests.
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-2.5 py-3">
                <div className="flex items-center justify-between rounded-md border border-border p-3.5">
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      Email updates
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Status updates for submitted requests
                    </p>
                  </div>
                  <Switch
                    checked={emailAlerts}
                    onCheckedChange={setEmailAlerts}
                  />
                </div>
                <div className="flex items-center justify-between rounded-md border border-border p-3.5">
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      SMS reminders
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Appointment and service follow-ups
                    </p>
                  </div>
                  <Switch checked={smsAlerts} onCheckedChange={setSmsAlerts} />
                </div>
              </div>
            </>
          )}

          {activeSheet === 'about' && (
            <>
              <SheetHeader>
                <SheetTitle>{REQ_BRAND.companyName}</SheetTitle>
                <SheetDescription>
                  Serving {REQ_BRAND.serviceArea}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-3 py-3 text-xs leading-relaxed text-muted-foreground">
                <p>{REQ_BRAND.aboutSummary}</p>
                <p>
                  Official website:{' '}
                  <a
                    href={REQ_BRAND.website}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-primary underline"
                  >
                    reqinc.com
                  </a>
                </p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
