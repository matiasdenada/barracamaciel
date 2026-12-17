import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// shadcn/ui Button with Barraca Maciel's styles (same as the Framer site's buttons).
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md font-normal no-underline transition-[color,background-color,box-shadow] duration-200 outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-visible:ring-[3px] focus-visible:ring-ring/40",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        outline:
          'bg-background text-primary inset-ring inset-ring-primary hover:bg-primary hover:text-primary-foreground hover:inset-ring-transparent',
        link: 'text-primary underline-offset-4 hover:text-primary-hover',
        ghost: 'bg-transparent text-primary hover:bg-primary/6 active:bg-primary/10'
      },
      size: {
        default:
          "h-[45px] gap-3 px-6 py-4 font-sans text-[18px] leading-[27px] [&_svg:not([class*='size-'])]:size-5",
        sm: "h-[37px] gap-3 px-4 py-2 font-sans-lf text-[14px] leading-[21px] [&_svg:not([class*='size-'])]:size-4",
        icon: "size-[45px] w-12 [&_svg:not([class*='size-'])]:size-5"
      }
    },
    compoundVariants: [
      { variant: 'outline', size: 'sm', class: 'hover:bg-primary-hover' },
      {
        variant: 'outline',
        size: 'icon',
        class: 'hover:bg-background hover:text-primary hover:inset-ring-primary'
      },
      {
        variant: 'link',
        size: 'default',
        class: 'h-[50px] gap-1.5 px-0 py-4 font-sans-lf hover:underline'
      },
      {
        variant: 'link',
        size: 'sm',
        class: 'h-auto gap-0.5 px-0 py-2 font-sans text-[18px] leading-[27px] [&_svg]:text-primary'
      }
    ],
    defaultVariants: { variant: 'default', size: 'default' }
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
