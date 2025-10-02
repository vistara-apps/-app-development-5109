import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Meeting from './pages/Meeting'
import Integrations from './pages/Integrations'
import Analytics from './pages/Analytics'
import { MeetingProvider } from './context/MeetingContext'

function App() {
  return (
    <MeetingProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/meeting/:id" element={<Meeting />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </AppShell>
    </MeetingProvider>
  )
}

export default App