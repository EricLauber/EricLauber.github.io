'use client'

import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.contains('dark')
    const next = !isDark
    localStorage.setItem('theme', next ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <button
      onClick={toggle}
      className="text-text-secondary hover:text-text-primary transition-colors"
      aria-label="Toggle dark mode"
    >
      <Sun size={18} className="block dark:hidden" />
      <Moon size={18} className="hidden dark:block" />
    </button>
  )
}