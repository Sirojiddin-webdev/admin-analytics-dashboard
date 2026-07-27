import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { useSidebar } from '../../context/SidebarContext'
import { MenuIcon, SunIcon, MoonIcon, BellIcon, ChevronUpDownIcon, SettingsIcon, LogoutIcon } from '../ui/Icons'

export default function Topbar({ title }) {
  const { isDark, toggleTheme } = useTheme()
  const { openMobile } = useSidebar()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-sm sm:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button
        type="button"
        onClick={openMobile}
        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Open sidebar"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <h1 className="min-w-0 flex-1 truncate text-lg font-semibold text-slate-800 dark:text-slate-100">
        {title}
      </h1>

      <button
        type="button"
        className="hidden rounded-md p-2 text-slate-500 hover:bg-slate-100 sm:block dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Notifications"
      >
        <BellIcon className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Toggle dark mode"
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
      </button>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 rounded-md p-1 pr-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-haspopup="true"
          aria-expanded={menuOpen}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
            SB
          </div>
          <span className="hidden text-sm font-medium text-slate-700 sm:block dark:text-slate-200">
            Sirojiddin
          </span>
          <ChevronUpDownIcon className="hidden h-4 w-4 text-slate-400 sm:block" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
            <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-700">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">Sirojiddin Bahrom o'g'li</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">sirojiddinpanjiyev65@gmail.com</p>
            </div>
            <a
              href="#settings"
              className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/60"
            >
              <SettingsIcon className="h-4 w-4" />
              Account settings
            </a>
            <button
              type="button"
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/60"
            >
              <LogoutIcon className="h-4 w-4" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
