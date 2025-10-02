import React, { useState } from 'react'
import { Plus, Search, Filter, Zap, Clock, CheckCircle, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import MeetingCard from '../components/MeetingCard'
import Button from '../components/Button'
import FileUpload from '../components/FileUpload'

export default function Dashboard({ onMeetingSelect }) {
  const { state, dispatch } = useApp()
  const [showUpload, setShowUpload] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredMeetings = state.meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || meeting.processingStatus === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleUpload = (meeting) => {
    dispatch({ type: 'ADD_MEETING', payload: meeting })
    setShowUpload(false)
    
    // Simulate AI processing
    setTimeout(() => {
      const processedMeeting = {
        ...meeting,
        processingStatus: 'complete',
        decisions: [
          {
            id: `decision-${Date.now()}`,
            text: 'Decided to move forward with the proposed timeline',
            timestamp: '00:05:30',
            context: 'After reviewing all options, team agreed on the timeline.',
            confidence: 0.85
          }
        ],
        actionItems: [
          {
            id: `action-${Date.now()}`,
            title: 'Follow up on project requirements',
            description: 'Review and clarify project requirements based on meeting discussion',
            assigneeId: state.currentUser.id,
            assigneeName: state.currentUser.name,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            status: 'pending',
            priority: 'medium',
            timestamp: '00:10:15',
            confidence: 0.88,
            syncedToTools: []
          }
        ]
      }
      dispatch({ type: 'UPDATE_MEETING', payload: processedMeeting })
    }, 3000)
  }

  // Calculate stats
  const totalMeetings = state.meetings.length
  const totalActionItems = state.meetings.reduce((acc, meeting) => 
    acc + (meeting.actionItems?.length || 0), 0
  )
  const completedItems = state.meetings.reduce((acc, meeting) => 
    acc + (meeting.actionItems?.filter(item => item.status === 'complete').length || 0), 0
  )
  const completionRate = totalActionItems > 0 ? Math.round((completedItems / totalActionItems) * 100) : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text">Dashboard</h1>
          <p className="text-text-muted mt-1">
            Welcome back! Here's what's happening with your meetings.
          </p>
        </div>
        <Button onClick={() => setShowUpload(true)} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Upload Meeting
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{totalMeetings}</p>
              <p className="text-sm text-text-muted">Total Meetings</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{totalActionItems}</p>
              <p className="text-sm text-text-muted">Action Items</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{completedItems}</p>
              <p className="text-sm text-text-muted">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{completionRate}%</p>
              <p className="text-sm text-text-muted">Completion Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search meetings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2 text-text focus-ring"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-text focus-ring"
          >
            <option value="all">All Status</option>
            <option value="complete">Complete</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Meetings Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-text">Recent Meetings</h2>
        {filteredMeetings.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMeetings.map((meeting) => (
              <MeetingCard
                key={meeting.id}
                meeting={meeting}
                onClick={() => onMeetingSelect(meeting.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-12 h-12 text-text-muted" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No meetings found</h3>
            <p className="text-text-muted mb-6">
              {searchQuery || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Upload your first meeting to get started with AI-powered insights.'
              }
            </p>
            <Button onClick={() => setShowUpload(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Upload Meeting
            </Button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <FileUpload
          onUpload={handleUpload}
          onClose={() => setShowUpload(false)}
        />
      )}
    </div>
  )
}