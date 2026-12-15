import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-extrabold transition-all disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-gold)]",
  {
    variants: {
      variant: {
        default:
          'animate-pulse-glow bg-gradient-to-r from-[var(--color-saffron)] to-[#ffb347] text-[#1a0d00] shadow-[0_12px_40px_-10px_var(--color-saffron)] hover:-translate-y-0.5 hover:scale-[1.04]',
        secondary: 'bg-[var(--color-navy)] text-[var(--color-paper)] border border-[var(--color-line)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]',
        outline: 'border border-[var(--color-line)] bg-transparent text-[var(--color-paper)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]',
        ghost: 'text-[var(--color-paper)] hover:bg-[var(--color-surface)] hover:shadow-sm',
      },
      size: {
        default: 'h-12 px-7 py-2',
        sm: 'h-10 px-4',
        lg: 'h-14 px-9 text-base',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
