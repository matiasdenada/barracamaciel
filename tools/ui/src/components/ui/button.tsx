import type { ComponentPropsWithoutRef, ElementType, ReactNode, Ref } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/utils'

// shadcn/ui Button, styled with Barraca Maciel's tokens (see ../../styles.css).
// Same variant and size names as shadcn: default · outline · link, and default · sm · icon.
const buttonVariants = cva(
  "m-0 appearance-none border-0 bg-transparent inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md font-normal no-underline transition-[color,background-color,box-shadow] duration-200 outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-visible:ring-[3px] focus-visible:ring-ring/40",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        outline:
          'bg-background text-primary inset-ring inset-ring-primary hover:bg-primary hover:text-primary-foreground hover:inset-ring-transparent',
        link: 'text-primary underline-offset-4 hover:text-primary-hover'
      },
      size: {
        default:
          "h-[50px] gap-3 px-6 py-4 font-sans text-[18px] leading-[27px] [&_svg:not([class*='size-'])]:size-5",
        sm: "h-[37px] gap-3 px-4 py-2 font-sans-lf text-[14px] leading-[21px] [&_svg:not([class*='size-'])]:size-4",
        icon: "h-[45px] w-12 [&_svg:not([class*='size-'])]:size-5"
      }
    },
    compoundVariants: [
      // Small outline fills green on hover, like the original Small Secondary.
      { variant: 'outline', size: 'sm', class: 'hover:bg-primary-hover' },
      // Icon-only outline (header phone) keeps its look on hover.
      {
        variant: 'outline',
        size: 'icon',
        class: 'hover:bg-background hover:text-primary hover:inset-ring-primary'
      },
      // Text links: nav and footer (default) underline on hover; arrow links (sm) don't.
      {
        variant: 'link',
        size: 'default',
        class: 'h-[50px] gap-1.5 px-0 py-4 font-sans-lf hover:underline'
      },
      {
        variant: 'link',
        size: 'sm',
        class:
          'h-auto gap-0.5 px-0 py-2 font-sans text-[18px] leading-[27px] [&_svg]:text-primary'
      }
    ],
    defaultVariants: { variant: 'default', size: 'default' }
  }
)

type ButtonProps<C extends ElementType> = {
  as?: C
  ref?: Ref<HTMLElement>
  children?: ReactNode
} & VariantProps<typeof buttonVariants> &
  Omit<ComponentPropsWithoutRef<C>, 'as'>

function Button<C extends ElementType = 'button'>({
  as,
  className,
  variant,
  size,
  ...props
}: ButtonProps<C>) {
  const Comp: ElementType = as ?? ('href' in props ? 'a' : 'button')
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? 'default'}
      data-size={size ?? 'default'}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
