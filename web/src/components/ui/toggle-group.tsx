'use client'

import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// shadcn/ui ToggleGroup, styled from our Button: an "on" item looks like the default (primary)
// button, an "off" item like the outline button. Chip size follows our small button.
const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md font-normal transition-[color,background-color,box-shadow] duration-200 outline-none select-none disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-[3px] focus-visible:ring-ring/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Off = low-emphasis outline button, on = default (primary) button
        chip: 'bg-background text-primary inset-ring inset-ring-primary/20 hover:inset-ring-primary active:bg-primary/6 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:inset-ring-primary data-[state=on]:hover:bg-primary-hover'
      },
      size: {
        default: 'h-[37px] px-4 py-2 font-sans-lf text-[16px] leading-[21px]'
      }
    },
    defaultVariants: { variant: 'chip', size: 'default' }
  }
)

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({})

function ToggleGroup({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn('flex items-center gap-2', className)} {...props}>
      <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>) {
  const ctx = React.useContext(ToggleGroupContext)
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(toggleVariants({ variant: ctx.variant || variant, size: ctx.size || size }), className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem, toggleVariants }
