import { useState } from 'react'
import { Settings as SettingsIcon, Bell, Shield, Database, Palette, Save } from 'lucide-react'

const sections = [
  {
    id: 'general', label: 'General', icon: SettingsIcon,
    fields: [
      { key: 'orgName',  label: 'Organization Name', type: 'text',   value: 'Rohtak Sports Authority' },
      { key: 'timezone', label: 'Timezone',           type: 'select', value: 'Asia/Kolkata', options: ['Asia/Kolkata','UTC','America/New_York','Europe/London'] },
      { key: 'dateFormat', label: 'Date Format',      type: 'select', value: 'DD/MM/YYYY',  options: ['DD/MM/YYYY','MM/DD/YYYY','YYYY-MM-DD'] },
    ]
  },
  {
    id: 'notifications', label: 'Notifications', icon: Bell,
    toggles: [
      { key: 'emailFixture',  label: 'Email on fixture scheduled', defaultOn: true },
      { key: 'emailResult',   label: 'Email on result logged',     defaultOn: true },
      { key: 'smsReminder',   label: 'SMS reminders (24hr before)',defaultOn: false },
    ]
  },
  {
    id: 'security', label: 'Security', icon: Shield,
    fields: [
      { key: 'password',   label: 'New Password',     type: 'password', value: '' },
      { key: 'confirmPwd', label: 'Confirm Password', type: 'password', value: '' },
    ]
  },
]

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [toggles, setToggles] = useState({ emailFixture: true, emailResult: true, smsReminder: false })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page-enter p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="section-heading text-3xl">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Configure your TourneyPro workspace</p>
      </div>

      {sections.map(sec => (
        <div key={sec.id} className="card overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-pitch-700 bg-pitch-800/40">
            <div className="w-8 h-8 rounded-lg bg-turf-500/10 border border-turf-500/20 flex items-center justify-center">
              <sec.icon size={15} className="text-turf-400" />
            </div>
            <h2 className="font-display text-lg font-bold text-white uppercase tracking-wider">{sec.label}</h2>
          </div>

          <div className="p-5 space-y-4">
            {sec.fields?.map(field => (
              <div key={field.key}>
                <label className="label">{field.label}</label>
                {field.type === 'select' ? (
                  <select className="input max-w-xs" defaultValue={field.value}>
                    {field.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={field.type} className="input max-w-xs" defaultValue={field.value} placeholder={field.label} />
                )}
              </div>
            ))}

            {sec.toggles?.map(t => (
              <div key={t.key} className="flex items-center justify-between py-1">
                <span className="text-sm text-slate-300">{t.label}</span>
                <button
                  onClick={() => setToggles(prev => ({...prev, [t.key]: !prev[t.key]}))}
                  className={`relative w-10 h-5 rounded-full transition-all ${toggles[t.key] ? 'bg-turf-500' : 'bg-pitch-600'}`}
                >
                  <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${toggles[t.key] ? 'left-5.5' : 'left-0.5'}`} style={{ left: toggles[t.key] ? '22px' : '2px' }} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* About card */}
      <div className="card p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Database size={14} className="text-turf-400" />
            <span className="text-sm font-medium text-white">TourneyPro</span>
            <span className="badge badge-green">v1.0.0</span>
          </div>
          <p className="text-xs text-slate-500">Full-stack MERN tournament management platform</p>
        </div>
        <div className="text-xs text-slate-600 font-mono">Build 2024.03</div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button onClick={handleSave} className={`btn-primary transition-all ${saved ? 'bg-turf-400' : ''}`}>
          {saved ? '✓ Saved!' : <><Save size={14}/> Save Changes</>}
        </button>
      </div>
    </div>
  )
}
