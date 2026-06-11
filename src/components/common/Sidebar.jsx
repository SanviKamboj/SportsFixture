import { NavLink, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  LayoutDashboard, Trophy, Users, MapPin,
  Calendar, BarChart2, Settings, ChevronRight, Zap
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tournaments',  icon: Trophy,          label: 'Tournaments' },
  { to: '/fixtures',     icon: Calendar,        label: 'Fixtures' },
  { to: '/standings',    icon: BarChart2,       label: 'Standings' },
  { to: '/teams',        icon: Users,           label: 'Teams' },
  { to: '/facilities',   icon: MapPin,          label: 'Facilities' },
]

export default function Sidebar() {
  const open = useSelector(s => s.ui.sidebarOpen)
  const location = useLocation()

  return (
    <aside
      className={clsx(
        'h-full bg-pitch-900 border-r border-pitch-700 flex flex-col transition-all duration-300 overflow-hidden shrink-0',
        open ? 'w-56' : 'w-14'
      )}
    >
      {/* Nav links */}
      <nav className="flex-1 py-4 px-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={clsx(
                'flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-turf-500/15 text-turf-400 border border-turf-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-pitch-800',
                !open && 'justify-center'
              )}
              title={!open ? label : undefined}
            >
              <Icon size={16} className="shrink-0" />
              {open && <span className="truncate">{label}</span>}
              {open && isActive && <ChevronRight size={13} className="ml-auto text-turf-500/60" />}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom: settings + collapse hint */}
      <div className="p-2 border-t border-pitch-700 space-y-0.5">
        <NavLink
          to="/settings"
          className={clsx(
            'flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-300 hover:bg-pitch-800 transition-all duration-150',
            !open && 'justify-center'
          )}
          title={!open ? 'Settings' : undefined}
        >
          <Settings size={16} className="shrink-0" />
          {open && <span>Settings</span>}
        </NavLink>

        {open && (
          <div className="px-2.5 py-2 mt-1">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Zap size={11} className="text-turf-500/50" />
              <span>TourneyPro v1.0</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
