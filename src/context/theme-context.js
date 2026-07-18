import { createContext } from 'react'

export const ThemeContext = createContext(undefined)

export const STORAGE_KEY = 'theme'
export const THEMES = ['light', 'dark', 'system']
