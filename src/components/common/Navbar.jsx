import { useDispatch, useSelector } from 'react-redux'
import { Menu, Bell, Trophy, Search, ChevronDown } from 'lucide-react'
import { toggleSidebar } from '../../store/slices/uiSlice'

export default function Navbar() {
  const dispatch = useDispatch()
  const notifications = useSelector(s => s.ui.notifications)

  return (
    <header className="h-14 bg-pitch-900/80 backdrop-blur-md border-b border-pitch-700 flex items-center px-4 gap-4 sticky top-0 z-30">
      {/* Left: hamburger + brand */}
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="btn-ghost p-2 -ml-1"
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-2 mr-4">
        <div className="w-7 h-7 rounded-lg bg-turf-500/20 border border-turf-500/40 flex items-center justify-center">
          <Trophy size={14} className="text-turf-400" />
        </div>
        <span className="font-display text-lg font-bold uppercase tracking-widest text-white hidden sm:block">
          Tourney<span className="text-turf-400">Pro</span>
        </span>
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search tournaments, teams, fixtures…"
            className="input pl-9 py-1.5 text-xs"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notification bell */}
        <button className="btn-ghost p-2 relative">
          <Bell size={16} />
          {notifications.length > 0 && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-turf-500" />
          )}
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2 pl-2 cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-turf-500 to-turf-300 flex items-center justify-center text-pitch-950 text-xs font-bold">
            A
          </div>
          <span className="text-sm text-slate-300 hidden sm:block">Admin</span>
          <ChevronDown size={13} className="text-slate-500 group-hover:text-slate-300 transition-colors" />
        </div>
      </div>
    </header>
  )
}
