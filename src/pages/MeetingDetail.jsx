import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Users, Edit, Check, X } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import ActionItemCard from '../components/ActionItemCard'
import StatusBadge from '../components/StatusBadge'

export default function MeetingDetail() {
  const { id } = useParams()
  const { meetings, updateActionItem } = useData()
  
  const meeting = meetings.find(m => m.id === id)

  if (!meeting) {
    return (
      <div className="text-center py-12">
        <h2 className="text-h2 text-text mb-2">Meeting not found</h2>
        <Link to="/meetings" className="text-primary hover:text-primaryHover">
          Back to meetings
        </Link>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link 
          to="/meetings"
          className="p-2 rounded-md text-textMuted hover:text-text hover:bg-surfaceHover"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text">{meeting.title}</h1>
          <div className="flex items-center space-x-4 mt-2 text-textMuted text-sm">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(meeting.date)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(meeting.duration)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{meeting.participants.length} participants</span>
            </div>
          </div>
        </div>
        <StatusBadge status={meeting.processingStatus} />
      </div>

      {/* Meeting Info */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Participants */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-4">Participants</h3>
          <div className="space-y-2">
            {meeting.participants.map((participant, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-sm text-primary font-medium">
                    {participant.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <span className="text-text">{participant}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Meeting Stats */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-4">Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-textMuted">Platform</span>
              <span className="text-text capitalize">{meeting.platform}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textMuted">Decisions</span>
              <span className="text-text">{meeting.decisions.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textMuted">Action Items</span>
              <span className="text-text">{meeting.actionItems.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textMuted">Completed</span>
              <span className="text-text">
                {meeting.actionItems.filter(item => item.status === 'complete').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decisions */}
      {meeting.decisions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-h2 text-text">Key Decisions</h2>
          <div className="space-y-3">
            {meeting.decisions.map(decision => (
              <div key={decision.id} className="card p-6">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-text font-medium">{decision.text}</p>
                  <span className="text-xs text-textMuted bg-surface px-2 py-1 rounded">
                    {Math.round(decision.confidence * 100)}% confidence
                  </span>
                </div>
                <p className="text-textMuted text-sm">{decision.context}</p>
                <div className="text-xs text-textMuted mt-2">
                  Timestamp: {Math.floor(decision.timestamp / 60)}:{(decision.timestamp % 60).toString().padStart(2, '0')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Items */}
      <div className="space-y-4">
        <h2 className="text-h2 text-text">Action Items</h2>
        {meeting.actionItems.length > 0 ? (
          <div className="space-y-4">
            {meeting.actionItems.map(item => (
              <ActionItemCard 
                key={item.id} 
                actionItem={item}
                onUpdate={(updates) => updateActionItem(meeting.id, item.id, updates)}
                showMeeting={false}
              />
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <Check className="w-12 h-12 text-textMuted mx-auto mb-4" />
            <h3 className="text-h3 text-text mb-2">No action items</h3>
            <p className="text-textMuted">
              {meeting.processingStatus === 'processing' 
                ? 'Still processing this meeting...' 
                : 'This meeting had no actionable items.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}