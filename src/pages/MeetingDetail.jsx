import React, { useState } from 'react'
import { ArrowLeft, Calendar, Clock, Users, Mic, FileText, MessageSquare, Play, Download } from 'lucide-react'
import { format } from 'date-fns'
import { useApp } from '../context/AppContext'
import ActionItemCard from '../components/ActionItemCard'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'

export default function MeetingDetail({ meetingId, onBack }) {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('overview')
  
  const meeting = state.meetings.find(m => m.id === meetingId)
  
  if (!meeting) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-text mb-2">Meeting not found</h2>
        <Button onClick={onBack} variant="ghost">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>
    )
  }

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const platformIcons = {
    zoom: '📹',
    meet: '📱',
    teams: '💻',
    upload: '📁'
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: FileText },
    { id: 'actions', name: 'Action Items', icon: MessageSquare, count: meeting.actionItems?.length },
    { id: 'transcript', name: 'Transcript', icon: Mic }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-3xl">{platformIcons[meeting.platform]}</span>
            <h1 className="text-2xl font-semibold text-text">{meeting.title}</h1>
            <StatusBadge status={meeting.processingStatus} />
          </div>
          <div className="flex flex-wrap items-center gap-6 text-text-muted">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(meeting.date), 'EEEE, MMMM d, yyyy')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(meeting.duration)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>{meeting.participants.length} participants</span>
            </div>
          </div>
        </div>
        {meeting.recordingUrl && (
          <div className="flex space-x-2">
            <Button variant="secondary" size="sm">
              <Play className="w-4 h-4 mr-2" />
              Play Recording
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-1 border-b-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text hover:border-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
                {tab.count && (
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    isActive ? 'bg-primary/10 text-primary' : 'bg-surface text-text-muted'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Participants */}
              <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold text-text mb-4">Participants</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {meeting.participants.map((participant, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {participant.charAt(0)}
                        </span>
                      </div>
                      <span className="text-text font-medium">{participant}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Decisions */}
              {meeting.decisions && meeting.decisions.length > 0 && (
                <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
                  <h3 className="text-lg font-semibold text-text mb-4">Key Decisions</h3>
                  <div className="space-y-4">
                    {meeting.decisions.map((decision) => (
                      <div key={decision.id} className="p-4 bg-bg rounded-lg border border-border">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-text">{decision.text}</h4>
                          <span className="text-xs text-text-muted bg-surface px-2 py-1 rounded">
                            {decision.timestamp}
                          </span>
                        </div>
                        <p className="text-text-muted text-sm">{decision.context}</p>
                        {decision.confidence < 0.9 && (
                          <div className="mt-2 text-xs text-warning">
                            Confidence: {Math.round(decision.confidence * 100)}%
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="secondary" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Export Summary
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Share with Team
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Recording
                  </Button>
                </div>
              </div>

              {/* Meeting Stats */}
              <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
                <h3 className="text-lg font-semibold text-text mb-4">Meeting Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Decisions Made</span>
                    <span className="text-text font-medium">{meeting.decisions?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Action Items</span>
                    <span className="text-text font-medium">{meeting.actionItems?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Participants</span>
                    <span className="text-text font-medium">{meeting.participants.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Duration</span>
                    <span className="text-text font-medium">{formatDuration(meeting.duration)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text">Action Items</h2>
              <div className="text-sm text-text-muted">
                {meeting.actionItems?.length || 0} total items
              </div>
            </div>
            
            {meeting.actionItems && meeting.actionItems.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {meeting.actionItems.map((actionItem) => (
                  <ActionItemCard key={actionItem.id} actionItem={actionItem} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text mb-2">No action items found</h3>
                <p className="text-text-muted">
                  {meeting.processingStatus === 'processing' 
                    ? 'AI is still processing this meeting. Action items will appear here once ready.'
                    : 'No action items were extracted from this meeting.'
                  }
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'transcript' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text">Meeting Transcript</h2>
              {meeting.transcriptText && (
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              )}
            </div>
            
            {meeting.transcriptText ? (
              <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
                <div className="prose prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-text text-sm leading-relaxed">
                    {meeting.transcriptText}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Mic className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text mb-2">
                  {meeting.processingStatus === 'processing' 
                    ? 'Transcribing audio...' 
                    : 'No transcript available'
                  }
                </h3>
                <p className="text-text-muted">
                  {meeting.processingStatus === 'processing' 
                    ? 'AI is converting the audio to text. This usually takes a few minutes.'
                    : 'The transcript for this meeting is not available.'
                  }
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}