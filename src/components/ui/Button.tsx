import { cva, type VariantProps } from '@/lib/cva'
import type { ComponentProps } from 'react'

const button = cva({
  base: 'inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:opacity-50',
  variants: {
    intent: {
      primary: 'bg-brand-500 text-white hover:bg-brand-500/90',
      ghost: 'bg-transparent hover:bg-black/5',
    },
    size: {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4',
    },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
})

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof button>

export function Button({ intent, size, className, ...props }: ButtonProps) {
  return <button className={button({ intent, size, className })} {...props} />
}
