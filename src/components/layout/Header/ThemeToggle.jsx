import { useTheme } from '@/providers'

export default function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme()

  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme(isDark ? 'light' : 'dark')
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-full bg-surface-100 hover:bg-surface-200 text-surface-600 hover:text-primary-500 transition-all duration-300 overflow-hidden w-10 h-10 flex items-center justify-center transform hover:scale-110 active:scale-95"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <span className={`text-xl absolute transition-all duration-500 transform ${isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}>
          🐱
        </span>
        <span className={`text-xl absolute transition-all duration-500 transform ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
          🌙
        </span>
      </div>
    </button>
  )
}
