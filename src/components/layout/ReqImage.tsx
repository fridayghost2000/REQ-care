import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ReqImageProps {
  src?: string
  alt: string
  className?: string
  fallbackLabel?: string
}

/**
 * Displays an original REQ photograph with a quiet neutral placeholder
 * when no dedicated photo is available on reqinc.com.
 */
export function ReqImage({ src, alt, className, fallbackLabel }: ReqImageProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-1.5 bg-muted p-4 text-center text-muted-foreground',
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-5 w-5" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="text-xs font-medium">{fallbackLabel}</span>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
