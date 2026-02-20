'use client'

import { type UseFormRegister } from 'react-hook-form'
import { cn } from '@/lib/utils'

interface InputProps {
  label: string
  name: string
  type?: 'text' | 'email' | 'tel' | 'textarea'
  placeholder?: string
  error?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>
  className?: string
}

export function Input({
  label,
  name,
  type = 'text',
  placeholder,
  error,
  register,
  className,
}: InputProps) {
  const baseClasses = cn(
    'w-full px-4 py-3 rounded-xl border border-border bg-background',
    'text-foreground placeholder:text-muted',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
    error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
    className
  )

  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-body-sm font-medium text-foreground">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          placeholder={placeholder}
          rows={5}
          className={cn(baseClasses, 'resize-none')}
          {...register(name)}
        />
      ) : (
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          className={baseClasses}
          {...register(name)}
        />
      )}
      {error && (
        <p className="text-body-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
