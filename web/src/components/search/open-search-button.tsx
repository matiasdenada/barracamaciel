'use client'

import type { ComponentProps } from 'react'

import { Button } from '@/components/ui/button'
import { openSearch } from './store'

export function OpenSearchButton({ onClick, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      type="button"
      onClick={(e) => {
        onClick?.(e)
        openSearch()
      }}
      {...props}
    />
  )
}
