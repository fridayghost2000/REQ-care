import { Bell } from 'lucide-react'
import { useRef, useState } from 'react'
import { BottomNav } from '@/components/layout/BottomNav'
import { MobileAppShell } from '@/components/layout/MobileAppShell'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { INITIAL_DEMO_REQUESTS, INITIAL_NOTIFICATIONS } from '@/data/reqData'
import {
  EquipmentCatalogScreen,
  EquipmentDetailScreen,
} from '@/features/equipment'
import { HomeScreen } from '@/features/home'
import { ProfileScreen } from '@/features/profile'
import {
  MyRequestsScreen,
  RequestDetailScreen,
  RequestFlowScreen,
} from '@/features/requests'
import { ServiceDetailScreen, ServicesScreen } from '@/features/services'
import { SupportScreen } from '@/features/support'
import { cn } from '@/lib/utils'
import type {
  AppTab,
  CustomerRequest,
  NotificationItem,
  ScreenRoute,
} from '@/types'

function getActiveTab(route: ScreenRoute): AppTab {
  switch (route.name) {
    case 'equipment':
    case 'equipment-detail':
      return 'equipment'
    case 'requests':
    case 'request-detail':
    case 'request-flow':
      return 'requests'
    case 'profile':
    case 'support':
      return 'profile'
    case 'home':
    case 'services':
    case 'service-detail':
    default:
      return 'home'
  }
}

export function App() {
  const [history, setHistory] = useState<ScreenRoute[]>([{ name: 'home' }])
  const [requests, setRequests] = useState<CustomerRequest[]>(
    INITIAL_DEMO_REQUESTS,
  )
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  )
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const currentRoute = history[history.length - 1]
  const activeTab = getActiveTab(currentRoute)
  const showBottomNav = currentRoute.name !== 'request-flow'
  const unreadCount = notifications.filter((n) => n.unread).length
  const activeRequestCount = requests.filter(
    (r) => r.status !== 'Completed',
  ).length

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigate = (next: ScreenRoute) => {
    setHistory((prev) => [...prev, next])
    scrollToTop()
  }

  const goBack = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'home' }]))
    scrollToTop()
  }

  const handleSelectTab = (tab: AppTab) => {
    setHistory([{ name: tab }])
    scrollToTop()
  }

  const handleAddRequest = (newReq: CustomerRequest) => {
    setRequests((prev) => [newReq, ...prev])
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Request Received',
        message: `${newReq.referenceNumber} (${newReq.itemName}) has been submitted for REQ review.`,
        time: 'Just now',
        unread: true,
        requestId: newReq.id,
      },
      ...prev,
    ])
  }

  const handleOpenNotifications = () => {
    setNotificationsOpen(true)
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  return (
    <MobileAppShell
      scrollRef={scrollRef}
      bottomNav={
        showBottomNav ? (
          <BottomNav
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            activeRequestCount={activeRequestCount}
          />
        ) : undefined
      }
    >
      {currentRoute.name === 'home' && (
        <HomeScreen
          onNavigate={navigate}
          onOpenNotifications={handleOpenNotifications}
          unreadCount={unreadCount}
        />
      )}

      {currentRoute.name === 'equipment' && (
        <EquipmentCatalogScreen
          key={`${currentRoute.initialCategory ?? 'all'}-${currentRoute.initialQuery ?? ''}`}
          initialCategory={currentRoute.initialCategory}
          initialQuery={currentRoute.initialQuery}
          onNavigate={navigate}
        />
      )}

      {currentRoute.name === 'equipment-detail' && (
        <EquipmentDetailScreen
          equipmentId={currentRoute.equipmentId}
          onBack={goBack}
          onNavigate={navigate}
        />
      )}

      {currentRoute.name === 'services' && (
        <ServicesScreen onBack={goBack} onNavigate={navigate} />
      )}

      {currentRoute.name === 'service-detail' && (
        <ServiceDetailScreen
          serviceId={currentRoute.serviceId}
          onBack={goBack}
          onNavigate={navigate}
        />
      )}

      {currentRoute.name === 'request-flow' && (
        <RequestFlowScreen
          presetType={currentRoute.presetType}
          presetItemName={currentRoute.presetItemName}
          onBack={goBack}
          onSubmitRequest={handleAddRequest}
          onNavigate={navigate}
        />
      )}

      {currentRoute.name === 'requests' && (
        <MyRequestsScreen requests={requests} onNavigate={navigate} />
      )}

      {currentRoute.name === 'request-detail' && (
        <RequestDetailScreen
          request={requests.find((r) => r.id === currentRoute.requestId)}
          onBack={goBack}
          onNavigate={navigate}
        />
      )}

      {currentRoute.name === 'profile' && <ProfileScreen onNavigate={navigate} />}

      {currentRoute.name === 'support' && <SupportScreen onBack={goBack} />}

      {/* Notifications Sheet */}
      <Sheet open={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <SheetContent side="bottom" className="rounded-md bg-card">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-sm font-semibold">
              <Bell className="h-4 w-4 text-primary" strokeWidth={1.75} />
              Notifications
            </SheetTitle>
            <SheetDescription className="text-xs">
              Updates on your REQ equipment and service requests.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-2.5 py-3">
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNotificationsOpen(false)
                  if (item.requestId) {
                    navigate({
                      name: 'request-detail',
                      requestId: item.requestId,
                    })
                  }
                }}
                className={cn(
                  'w-full rounded-md border border-border p-3 text-left transition-colors hover:bg-muted/50',
                  item.unread ? 'bg-muted/40' : 'bg-card',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    {item.title}
                  </span>
                  <Badge variant="secondary" className="text-[10px] font-medium">
                    {item.time}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.message}
                </p>
              </button>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </MobileAppShell>
  )
}

export default App
