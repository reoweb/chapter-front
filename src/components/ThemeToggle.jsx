import { useTheme } from '../context/useTheme'

const NEXT_THEME = {
  light: 'dark',
  dark: 'system',
  system: 'light',
}

const THEME_LABEL = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(NEXT_THEME[theme])}
    >
      Theme: {THEME_LABEL[theme]}
    </button>
  )
}

export default ThemeToggle
