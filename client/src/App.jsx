import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import Sidebar from './components/common/Sidebar'
import Dashboard from './pages/Dashboard'
import Tournaments from './pages/Tournaments'
import TournamentDetail from './pages/TournamentDetail'
import Fixtures from './pages/Fixtures'
import Standings from './pages/Standings'
import Teams from './pages/Teams'
import Facilities from './pages/Facilities'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import LadderTournament from './pages/LadderTournament'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen overflow-hidden">
        {/* Top navbar */}
        <Navbar />

        {/* Body: sidebar + main */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/"                    element={<Dashboard />} />
              <Route path="/tournaments"         element={<Tournaments />} />
              <Route path="/tournaments/:id"     element={<TournamentDetail />} />
              <Route path="/fixtures"            element={<Fixtures />} />
              <Route path="/standings"           element={<Standings />} />
              <Route path="/teams"               element={<Teams />} />
              <Route path="/facilities"          element={<Facilities />} />
              <Route path="/settings"            element={<Settings />} />
              <Route path="*"                    element={<NotFound />} />
              <Route path="/ladder" element={<LadderTournament />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
