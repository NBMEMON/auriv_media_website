import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-body-sm font-medium',
        variant === 'default' && 'bg-gray-100 text-secondary',
        variant === 'primary' && 'bg-primary/10 text-primary',
        variant === 'outline' && 'border border-border text-secondary',
        className
      )}
    >
      {children}
    </span>
  )
}
