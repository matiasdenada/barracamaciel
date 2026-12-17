'use client'

// Tiny bridge between the search buttons and the one search dialog in the layout.
// open() focuses the dialog's input inside the click itself, so phones show the keyboard right away.
type Handlers = { open: () => void }
let handlers: Handlers | null = null

export const registerSearch = (h: Handlers | null) => {
  handlers = h
}

export const openSearch = () => {
  if (handlers) handlers.open()
  else window.location.href = '/productos?buscar=1'
}
