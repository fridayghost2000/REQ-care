import { CheckCircle2, ExternalLink, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { REQ_LOCATIONS, SAMPLE_CUSTOMER } from '@/data/reqData'
import { cn } from '@/lib/utils'

interface SupportScreenProps {
  onBack: () => void
}

/** Screen 8 — Verified REQ branch locations and customer contact form. */
export function SupportScreen({ onBack }: SupportScreenProps) {
  const [name, setName] = useState(SAMPLE_CUSTOMER.name)
  const [email, setEmail] = useState(SAMPLE_CUSTOMER.email)
  const [phone, setPhone] = useState(SAMPLE_CUSTOMER.phone)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email, and message.')
      return
    }
    setSent(true)
    setMessage('')
  }

  return (
    <div>
      <ScreenHeader
        title="Support & locations"
        subtitle="NH, MA & ME branches"
        onBack={onBack}
      />

      <div className="space-y-5 px-4 pt-4 pb-8">
        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-foreground">
            REQ branch locations
          </h2>

          <div className="space-y-2.5">
            {REQ_LOCATIONS.map((branch) => (
              <Card
                key={branch.id}
                className="rounded-md border-border bg-card"
              >
                <CardContent className="space-y-3 p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {branch.city}, {branch.state}
                      </h3>
                      {branch.isHeadquarters && (
                        <Badge
                          variant="secondary"
                          className="text-[10px] font-medium"
                        >
                          Headquarters
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 flex items-start gap-1.5 text-xs text-muted-foreground">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.75}
                      />
                      <span>{branch.address}</span>
                    </p>
                    <p className="tabular-nums mt-1 flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <Phone
                        className="h-3.5 w-3.5 shrink-0 text-primary"
                        strokeWidth={1.75}
                      />
                      <span>{branch.phone}</span>
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={`tel:${branch.phone.replace(/[^0-9]/g, '')}`}
                      className={cn(
                        buttonVariants({ size: 'sm' }),
                        'h-9 flex-1 rounded-md text-xs font-medium',
                      )}
                    >
                      <Phone className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
                      Call now
                    </a>
                    <a
                      href={branch.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ variant: 'outline', size: 'sm' }),
                        'h-9 flex-1 rounded-md text-xs font-medium',
                      )}
                    >
                      Directions
                      <ExternalLink
                        className="ml-1.5 h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-foreground">Contact us</h2>

          <Card className="rounded-md border-border bg-card">
            <CardContent className="p-4">
              {sent ? (
                <div className="space-y-3 py-4 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Message received
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Thank you for reaching out. The REQ team will review your
                    inquiry and follow up.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSent(false)}
                    className="rounded-md text-xs"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-md bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <Label htmlFor="support-name" className="text-xs">
                      Full name *
                    </Label>
                    <Input
                      id="support-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-10 rounded-md text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="support-email" className="text-xs">
                      Email *
                    </Label>
                    <Input
                      id="support-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-10 rounded-md text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="support-phone" className="text-xs">
                      Phone
                    </Label>
                    <Input
                      id="support-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-10 rounded-md text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="support-msg" className="text-xs">
                      How can REQ help? *
                    </Label>
                    <Textarea
                      id="support-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about equipment, rentals, repairs, or home modifications..."
                      className="rounded-md text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="h-10 w-full rounded-md text-xs font-medium"
                  >
                    Send message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
