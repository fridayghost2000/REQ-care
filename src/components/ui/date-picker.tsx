import { CalendarIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

interface DatePickerProps {
  id?: string
  value?: Date
  onChange: (date: Date | undefined) => void
  placeholder?: string
  disabledBefore?: Date
}

/** Reusable shadcn Popover + Button + Calendar date picker. */
export function DatePicker({
  id,
  value,
  onChange,
  placeholder = 'Select date',
  disabledBefore,
}: DatePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            className={cn(
              'h-10 w-full justify-start rounded-md bg-card px-3 text-left text-xs font-normal',
              !value && 'text-muted-foreground',
            )}
          />
        }
      >
        <CalendarIcon className="mr-2 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        <span className="truncate">
          {value
            ? value.toLocaleDateString('en-US', {
                month: 'short',
                day: '2-digit',
                year: 'numeric',
              })
            : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto rounded-md p-0">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(selected) => {
            onChange(selected)
            setOpen(false)
          }}
          disabled={disabledBefore ? { before: disabledBefore } : undefined}
        />
      </PopoverContent>
    </Popover>
  )
}
