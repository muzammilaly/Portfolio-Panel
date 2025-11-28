import { motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorage'

const sun: Variants = {
  initial: { rotate: 0, scale: 0.9 },
  active: {
    rotate: 45,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 15 }
  }
} as const

const moon: Variants = {
  initial: { x: 0, opacity: 0 },
  active: {
    x: 6,
    opacity: 1,
    transition: { type: 'spring', stiffness: 150, damping: 12 }
  }
} as const

export const ThemeToggle = () => {
  const [theme, setTheme] = useLocalStorageState<'light' | 'dark'>('pp-theme', 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button className="theme-toggle" onClick={() => setTheme(nextTheme)} aria-label="Toggle theme">
      <motion.span className="sun" variants={sun} animate={theme === 'light' ? 'active' : 'initial'}>
        ☀️
      </motion.span>
      <motion.span className="moon" variants={moon} animate={theme === 'dark' ? 'active' : 'initial'}>
        🌙
      </motion.span>
    </button>
  )
}


