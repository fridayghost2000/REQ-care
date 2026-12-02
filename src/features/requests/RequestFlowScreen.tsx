import {
  Accessibility,
  CalendarClock,
  CheckCircle2,
  Home as HomeIcon,
  Package,
  RefreshCw,
  Wrench,
} from 'lucide-react'
import { useState } from 'react'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { DatePicker } from '@/components/ui/date-picker'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { RESUPPLY_CATEGORIES, SAMPLE_CUSTOMER } from '@/data/reqData'
import { cn } from '@/lib/utils'
import type { CustomerRequest, RequestType, ScreenRoute } from '@/types'

interface RequestFlowScreenProps {
  presetType?: RequestType
  presetItemName?: string
  onBack: () => void
  onSubmitRequest: (request: CustomerRequest) => void
  onNavigate: (route: ScreenRoute) => void
}

const REQUEST_OPTIONS: Array<{
  type: RequestType
  description: string
  icon: typeof Package
}> = [
  {
    type: 'Equipment',
    description: 'Request a quote or product guidance',
    icon: Package,
  },
  {
    type: 'Equipment Rental',
    description: 'Short-term scooters, wheelchairs, lifts, beds',
    icon: CalendarClock,
  },
  {
    type: 'Repair / Maintenance',
    description: 'Equipment repairs, setup, or PMI',
    icon: Wrench,
  },
  {
    type: 'Home Modification',
    description: 'Ramps, stairlifts, bath & ceiling lifts',
    icon: HomeIcon,
  },
  {
    type: 'Medical Supply Resupply',
    description: 'Enteral feeding, incontinence, urological',
    icon: RefreshCw,
  },
  {
    type: 'Complex Rehabilitation',
    description: 'Pediatric & adult ATP evaluation',
    icon: Accessibility,
  },
]

const STEP_TITLES = [
  'What do you need?',
  'Request details',
  'Contact information',
  'Preferred contact',
  'Review & submit',
]

/** Screen 5 — 5-step customer request and inquiry flow matching REQ website forms. */
export function RequestFlowScreen({
  presetType,
  presetItemName,
  onBack,
  onSubmitRequest,
  onNavigate,
}: RequestFlowScreenProps) {
  const [step, setStep] = useState(presetType ? 2 : 1)
  const [requestType, setRequestType] = useState<RequestType>(
    presetType ?? 'Equipment',
  )
  const [itemName, setItemName] = useState(presetItemName ?? '')
  const [resupplyCategory, setResupplyCategory] = useState<string>(
    RESUPPLY_CATEGORIES[0],
  )
  const [rentalFrom, setRentalFrom] = useState<Date | undefined>(undefined)
  const [rentalTo, setRentalTo] = useState<Date | undefined>(undefined)
  const [description, setDescription] = useState('')
  const [additionalNotes, setAdditionalNotes] = useState('')

  const [fullName, setFullName] = useState(SAMPLE_CUSTOMER.name)
  const [email, setEmail] = useState(SAMPLE_CUSTOMER.email)
  const [phone, setPhone] = useState(SAMPLE_CUSTOMER.phone)
  const [cityState, setCityState] = useState(SAMPLE_CUSTOMER.cityState)
  const [address, setAddress] = useState('')

  const [preferredMethod, setPreferredMethod] = useState('Phone')
  const [preferredTime, setPreferredTime] = useState('Morning')
  const [preferredDate, setPreferredDate] = useState<Date | undefined>(
    undefined,
  )

  const [error, setError] = useState('')
  const [submittedRequest, setSubmittedRequest] =
    useState<CustomerRequest | null>(null)

  const needsAddress =
    requestType === 'Equipment Rental' ||
    requestType === 'Home Modification' ||
    requestType === 'Medical Supply Resupply'

  const effectiveItemName =
    requestType === 'Medical Supply Resupply' && !itemName.trim()
      ? `${resupplyCategory} Supplies`
      : itemName

  const validateAndNext = () => {
    setError('')
    if (step === 2) {
      if (!effectiveItemName.trim()) {
        setError('Please enter the equipment or service name.')
        return
      }
      if (requestType === 'Equipment Rental' && (!rentalFrom || !rentalTo)) {
        setError('Please select rental start and end dates.')
        return
      }
      if (!description.trim()) {
        setError('Please provide a brief description of your request.')
        return
      }
    }
    if (step === 3) {
      if (
        !fullName.trim() ||
        !email.trim() ||
        !phone.trim() ||
        !cityState.trim()
      ) {
        setError('Please complete all required contact fields.')
        return
      }
      if (!email.includes('@')) {
        setError('Please enter a valid email address.')
        return
      }
      if (needsAddress && !address.trim()) {
        setError('Please provide a service or delivery street address.')
        return
      }
    }
    setStep((s) => Math.min(5, s + 1))
  }

  const handleSubmit = () => {
    const refNum = `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })

    const formatDate = (d?: Date) =>
      d
        ? d.toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          })
        : ''

    const rentalNote =
      requestType === 'Equipment Rental' && rentalFrom && rentalTo
        ? `Rental dates: ${formatDate(rentalFrom)} to ${formatDate(rentalTo)}. `
        : ''

    const newRequest: CustomerRequest = {
      id: `req-${Date.now()}`,
      referenceNumber: refNum,
      type: requestType,
      itemName: effectiveItemName.trim() || requestType,
      description: `${rentalNote}${description.trim()}`,
      additionalNotes: additionalNotes.trim() || undefined,
      submittedDate: today,
      status: 'Submitted',
      contactName: fullName.trim(),
      contactEmail: email.trim(),
      contactPhone: phone.trim(),
      cityState: cityState.trim(),
      preferredContactMethod: preferredMethod,
      preferredTime,
      timeline: [
        {
          status: 'Submitted',
          label: 'Request submitted',
          description:
            'Your request has been received. The REQ team will review it and contact you.',
          timestamp: today,
          completed: true,
          current: true,
        },
        {
          status: 'Under Review',
          label: 'Under review',
          description: 'An REQ specialist will review your details and follow up.',
          completed: false,
        },
      ],
    }

    onSubmitRequest(newRequest)
    setSubmittedRequest(newRequest)
  }

  if (submittedRequest) {
    return (
      <div>
        <ScreenHeader title="Request received" />
        <div className="space-y-4 px-4 pt-6 pb-8">
          <Card className="rounded-md border-border bg-card text-center">
            <CardContent className="space-y-4 p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
              </div>

              <div className="space-y-1.5">
                <Badge
                  variant="secondary"
                  className="tabular-nums text-xs font-medium"
                >
                  {submittedRequest.referenceNumber}
                </Badge>
                <h2 className="text-lg font-semibold text-foreground">
                  Request received
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Thank you, {submittedRequest.contactName}. The REQ team will
                  review your {submittedRequest.type.toLowerCase()} inquiry and
                  contact you to confirm next steps.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background p-3.5 text-left text-xs text-muted-foreground">
                <p>
                  <strong className="font-medium text-foreground">
                    Item / Service:
                  </strong>{' '}
                  {submittedRequest.itemName}
                </p>
                <p className="mt-1">
                  <strong className="font-medium text-foreground">
                    Status:
                  </strong>{' '}
                  Submitted (Pending REQ review)
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <Button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'request-detail',
                      requestId: submittedRequest.id,
                    })
                  }
                  className="h-10 w-full rounded-md text-xs font-medium"
                >
                  View request status
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onNavigate({ name: 'home' })}
                  className="h-10 w-full rounded-md text-xs font-medium"
                >
                  Back to home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div>
      <ScreenHeader
        title="New request"
        subtitle={`Step ${step} of 5 · ${STEP_TITLES[step - 1]}`}
        onBack={() => (step > 1 ? setStep((s) => s - 1) : onBack())}
      />

      <div className="space-y-4 px-4 pt-4 pb-8">
        <Progress value={(step / 5) * 100} className="h-1.5" />

        {error && (
          <div
            role="alert"
            className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {error}
          </div>
        )}

        {/* Step 1: Request Type */}
        {step === 1 && (
          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold text-foreground">
              What do you need?
            </h2>
            <div className="space-y-2">
              {REQUEST_OPTIONS.map((option) => {
                const Icon = option.icon
                const selected = requestType === option.type
                return (
                  <Button
                    key={option.type}
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setRequestType(option.type)
                      if (!itemName) setItemName(option.type)
                    }}
                    className={cn(
                      'flex h-auto w-full items-center justify-start gap-3 rounded-md p-3.5 text-left',
                      selected
                        ? 'border-primary bg-primary/5 hover:bg-primary/10'
                        : 'border-border bg-card hover:bg-muted/40',
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-md border',
                        selected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground',
                      )}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 whitespace-normal">
                      <p className="text-xs font-semibold text-foreground">
                        {option.type}
                      </p>
                      <p className="text-[11px] font-normal text-muted-foreground">
                        {option.description}
                      </p>
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>
        )}

        {/* Step 2: Request Details */}
        {step === 2 && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-4 p-4">
              {requestType === 'Medical Supply Resupply' && (
                <div className="space-y-1.5">
                  <Label className="text-xs">Supply category *</Label>
                  <Select
                    value={resupplyCategory}
                    onValueChange={(v) => {
                      if (v) {
                        setResupplyCategory(v)
                        setItemName(`${v} Supplies`)
                      }
                    }}
                  >
                    <SelectTrigger className="h-10 rounded-md text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {RESUPPLY_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="req-item" className="text-xs">
                  Selected product or service *
                </Label>
                <Input
                  id="req-item"
                  value={effectiveItemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g., Manual Wheelchair, Stairlift, Enteral Supplies"
                  className="h-10 rounded-md text-sm"
                />
              </div>

              {requestType === 'Equipment Rental' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="rental-from" className="text-xs">
                      Rental from *
                    </Label>
                    <DatePicker
                      id="rental-from"
                      value={rentalFrom}
                      onChange={setRentalFrom}
                      placeholder="Start date"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rental-to" className="text-xs">
                      Rental to *
                    </Label>
                    <DatePicker
                      id="rental-to"
                      value={rentalTo}
                      onChange={setRentalTo}
                      placeholder="End date"
                      disabledBefore={rentalFrom}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="req-desc" className="text-xs">
                  Brief description *
                </Label>
                <Textarea
                  id="req-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you need (do not include sensitive medical documents)."
                  className="rounded-md text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="req-notes" className="text-xs">
                  Additional requirements (optional)
                </Label>
                <Textarea
                  id="req-notes"
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Accessibility notes or delivery questions..."
                  className="rounded-md text-sm"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Contact Info */}
        {step === 3 && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-3.5 p-4">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name" className="text-xs">
                  Full name *
                </Label>
                <Input
                  id="contact-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-10 rounded-md text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-email" className="text-xs">
                  Email *
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 rounded-md text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-phone" className="text-xs">
                  Phone *
                </Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-10 rounded-md text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-city" className="text-xs">
                  City / State *
                </Label>
                <Input
                  id="contact-city"
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder="e.g., Manchester, NH"
                  className="h-10 rounded-md text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-address" className="text-xs">
                  Street address {needsAddress ? '*' : '(optional)'}
                </Label>
                <Input
                  id="contact-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Required for rentals, home modifications, or resupply"
                  className="h-10 rounded-md text-sm"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Preferred Contact */}
        {step === 4 && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-4 p-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Preferred contact method</Label>
                <Select
                  value={preferredMethod}
                  onValueChange={(v) => v && setPreferredMethod(v)}
                >
                  <SelectTrigger className="h-10 rounded-md text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Phone">Phone</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">Best time to reach you</Label>
                <Select
                  value={preferredTime}
                  onValueChange={(v) => v && setPreferredTime(v)}
                >
                  <SelectTrigger className="h-10 rounded-md text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning</SelectItem>
                    <SelectItem value="Afternoon">Afternoon</SelectItem>
                    <SelectItem value="Evening">Evening</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="pref-date" className="text-xs">
                  Preferred follow-up date (optional)
                </Label>
                <DatePicker
                  id="pref-date"
                  value={preferredDate}
                  onChange={setPreferredDate}
                  placeholder="Pick follow-up date"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Review & Submit */}
        {step === 5 && (
          <Card className="rounded-md border-border bg-card">
            <CardContent className="space-y-3 p-4 text-xs">
              <h2 className="text-sm font-semibold text-foreground">
                Review your request
              </h2>
              <div className="space-y-2 rounded-md border border-border bg-background p-3.5">
                <p>
                  <span className="text-muted-foreground">Type:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {requestType}
                  </strong>
                </p>
                <p>
                  <span className="text-muted-foreground">Item / Service:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {effectiveItemName}
                  </strong>
                </p>
                {requestType === 'Equipment Rental' && rentalFrom && rentalTo && (
                  <p>
                    <span className="text-muted-foreground">Rental dates:</span>{' '}
                    <strong className="tabular-nums font-medium text-foreground">
                      {rentalFrom.toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                        year: 'numeric',
                      })}{' '}
                      to{' '}
                      {rentalTo.toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                        year: 'numeric',
                      })}
                    </strong>
                  </p>
                )}
                <p>
                  <span className="text-muted-foreground">Description:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {description}
                  </strong>
                </p>
                <p>
                  <span className="text-muted-foreground">Contact:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {fullName} ({phone}, {email})
                  </strong>
                </p>
                <p>
                  <span className="text-muted-foreground">Location:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {address ? `${address}, ` : ''}
                    {cityState}
                  </strong>
                </p>
                <p>
                  <span className="text-muted-foreground">Follow-up:</span>{' '}
                  <strong className="font-medium text-foreground">
                    {preferredMethod} ({preferredTime})
                    {preferredDate
                      ? ` · ${preferredDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric',
                        })}`
                      : ''}
                  </strong>
                </p>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Submitting sends an inquiry to REQ. Pricing, availability, and
                scheduling are confirmed directly by our team.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-2.5 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={() => (step > 1 ? setStep((s) => s - 1) : onBack())}
            className="h-11 flex-1 rounded-md bg-card text-xs font-medium"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          {step < 5 ? (
            <Button
              type="button"
              onClick={validateAndNext}
              className="h-11 flex-1 rounded-md text-xs font-medium"
            >
              Continue
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              className="h-11 flex-1 rounded-md text-xs font-medium"
            >
              Submit request
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
