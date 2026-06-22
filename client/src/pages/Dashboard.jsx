import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Trophy, Users, MapPin, Calendar, ArrowRight, Zap, TrendingUp, Clock } from 'lucide-react'
import StatCard from '../components/common/StatCard'
import { StatusBadge, FormatBadge, SportBadge } from '../components/common/Badges'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const activityData = [
  { day: 'Mon', matches: 2 }, { day: 'Tue', matches: 0 }, { day: 'Wed', matches: 3 },
  { day: 'Thu', matches: 1 }, { day: 'Fri', matches: 4 }, { day: 'Sat', matches: 2 }, { day: 'Sun', matches: 5 },
]

export default function Dashboard() {
  const tournaments = useSelector(s => s.tournaments.items)
  const teams       = useSelector(s => s.teams.items)
  const facilities  = useSelector(s => s.facilities.items)
  const fixtures    = useSelector(s => s.fixtures.items)

  const active    = tournaments.filter(t => t.status === 'ongoing')
  const upcoming  = fixtures.filter(f => f.result.status === 'scheduled').slice(0, 4)
  const recent    = fixtures.filter(f => f.result.status === 'completed').slice(-3).reverse()

  return (
    <div className="page-enter space-y-8 p-6 max-w-7xl mx-auto">

      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl bg-pitch-800 border border-pitch-700 p-8">
        <div className="absolute inset-0 pitch-lines opacity-60" />
        <div className="absolute right-0 top-0 w-72 h-full bg-gradient-to-l from-turf-500/5 to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <span className="badge-green">
              <span className="w-1.5 h-1.5 rounded-full bg-turf-400 live-dot inline-block" />
              {active.length} tournament{active.length !== 1 ? 's' : ''} live
            </span>
          </div>
          <h1 className="font-display text-5xl font-black text-white uppercase tracking-wider mb-2">
            Welcome back,<br /><span className="text-gradient">Admin</span>
          </h1>
          <p className="text-slate-400 text-sm max-w-md">
            {upcoming.length} fixtures scheduled this week. {recent.length} results logged recently.
          </p>
          <div className="flex gap-3 mt-5">
            <Link to="/tournaments" className="btn-primary">
              <Trophy size={15} /> Manage Tournaments
            </Link>
            <Link to="/fixtures" className="btn-secondary">
              <Calendar size={15} /> View Schedule
            </Link>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Tournaments" value={active.length}              icon={Trophy}   color="turf" />
        <StatCard label="Total Teams"         value={teams.length}              icon={Users}    color="blue" />
        <StatCard label="Facilities"          value={facilities.filter(f=>f.isActive).length} icon={MapPin} color="amber" />
        <StatCard label="Fixtures This Week"  value={upcoming.length}           icon={Calendar} color="red" />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Active Tournaments */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="section-heading text-xl">Active Tournaments</h2>
            <Link to="/tournaments" className="btn-ghost text-xs">
              View all <ArrowRight size={13} />
            </Link>
          </div>

          <div className="space-y-3">
            {active.length === 0 ? (
              <div className="card p-8 text-center text-slate-600 text-sm">No active tournaments</div>
            ) : active.map(t => (
              <Link key={t._id} to={`/tournaments/${t._id}`} className="card-hover p-4 block">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">{t.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <SportBadge sport={t.sport} />
                      <FormatBadge format={t.format} />
                    </div>
                  </div>
                  <StatusBadge status={t.status} />
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{t.completedMatches} of {t.totalMatches} matches played</span>
                    <span className="text-turf-400 font-mono">
                      {t.totalMatches > 0 ? Math.round((t.completedMatches / t.totalMatches) * 100) : 0}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-pitch-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-turf-500 to-turf-400 rounded-full transition-all duration-500"
                      style={{ width: `${t.totalMatches > 0 ? (t.completedMatches / t.totalMatches) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Users size={11} />{t.teams.length} teams</span>
                  <span className="flex items-center gap-1"><Clock size={11} />
                    {t.startDate} → {t.endDate}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Match activity chart */}
          <div>
            <h2 className="section-heading text-xl mb-4">Weekly Activity</h2>
            <div className="card p-5">
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={activityData} barSize={28}>
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={20} />
                  <Tooltip
                    contentStyle={{ background: '#0b1a13', border: '1px solid #183d2c', borderRadius: '8px', fontSize: '12px' }}
                    cursor={{ fill: 'rgba(0,201,110,0.05)' }}
                  />
                  <Bar dataKey="matches" radius={[4, 4, 0, 0]}>
                    {activityData.map((e, i) => (
                      <Cell key={i} fill={e.matches === Math.max(...activityData.map(d => d.matches)) ? '#00c96e' : '#183d2c'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">

          {/* Upcoming fixtures */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-heading text-xl">Upcoming</h2>
              <Link to="/fixtures" className="btn-ghost text-xs"><ArrowRight size={13} /></Link>
            </div>
            <div className="space-y-2">
              {upcoming.length === 0 ? (
                <div className="card p-6 text-center text-slate-600 text-xs">No upcoming fixtures</div>
              ) : upcoming.map(f => (
                <div key={f._id} className="card p-3">
                  <div className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
                    <Clock size={10} />
                    {f.scheduledDate} · {f.scheduledTime}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{f.homeTeam.logo}</span>
                      <span className="text-sm font-medium text-white">{f.homeTeam.name}</span>
                    </div>
                    <span className="font-mono text-xs text-turf-500 bg-turf-500/10 px-2 py-0.5 rounded">VS</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{f.awayTeam.name}</span>
                      <span className="text-base">{f.awayTeam.logo}</span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 mt-2 truncate">{f.facility.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent results */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-heading text-xl">Results</h2>
            </div>
            <div className="space-y-2">
              {recent.map(f => (
                <div key={f._id} className="card p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span>{f.homeTeam.logo}</span>
                      <span className="text-xs text-slate-300">{f.homeTeam.name}</span>
                    </div>
                    <div className="font-display text-lg font-bold text-white">
                      {f.result.homeScore} <span className="text-slate-600 text-sm">–</span> {f.result.awayScore}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-300">{f.awayTeam.name}</span>
                      <span>{f.awayTeam.logo}</span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 text-center mt-1">{f.scheduledDate} · R{f.round}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="card p-4 space-y-2">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Actions</h3>
            {[
              { to: '/tournaments', icon: Trophy,   label: 'New Tournament' },
              { to: '/teams',       icon: Users,    label: 'Add Team' },
              { to: '/facilities',  icon: MapPin,   label: 'Add Facility' },
            ].map(({ to, icon: Icon, label }) => (
              <Link key={to} to={to} className="flex items-center gap-3 p-2 rounded-lg hover:bg-pitch-800 transition-colors group text-slate-400 hover:text-turf-400">
                <div className="w-7 h-7 rounded-md bg-pitch-800 group-hover:bg-turf-500/15 flex items-center justify-center transition-colors">
                  <Icon size={13} />
                </div>
                <span className="text-sm">{label}</span>
                <Zap size={11} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-turf-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
