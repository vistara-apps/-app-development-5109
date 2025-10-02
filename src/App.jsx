import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import MeetingDetail from './pages/MeetingDetail'
import Integrations from './pages/Integrations'
import Analytics from './pages/Analytics'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedMeetingId, setSelectedMeetingId] = useState(null)

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onMeetingSelect={(id) => {
          setSelectedMeetingId(id)
          setCurrentPage('meeting-detail')
        }} />
      case 'meeting-detail':
        return <MeetingDetail 
          meetingId={selectedMeetingId} 
          onBack={() => setCurrentPage('dashboard')} 
        />
      case 'integrations':
        return <Integrations />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard onMeetingSelect={(id) => {
          setSelectedMeetingId(id)
          setCurrentPage('meeting-detail')
        }} />
    }
  }

  return (
    <AppProvider>
      <AppShell currentPage={currentPage} onNavigate={setCurrentPage}>
        {renderPage()}
      </AppShell>
    </AppProvider>
  )
}

export default App