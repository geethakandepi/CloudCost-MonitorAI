import { useTheme } from '../../hooks/useTheme.js'
import { Button } from './Button.jsx'

const preferences = ['system', 'light', 'dark']

export function ThemeToggle() {
  const { preference, resolvedTheme, setPreference } = useTheme()

  const nextPreference = preferences[(preferences.indexOf(preference) + 1) % preferences.length]

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold text-slate-200">
      <span className="px-3 py-1 text-slate-400">Theme</span>
      <Button variant="ghost" className="px-3 py-1 text-xs" onClick={() => setPreference(nextPreference)}>
        {resolvedTheme === 'dark' ? 'Dark' : 'Light'} / {preference}
      </Button>
    </div>
  )
}