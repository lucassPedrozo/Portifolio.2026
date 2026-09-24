import type { CSSProperties } from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Delay step for `animate-rise-in` / `animate-line-in` (see index.css).
export function stagger(index: number) {
  return { '--stagger': index } as CSSProperties
}
