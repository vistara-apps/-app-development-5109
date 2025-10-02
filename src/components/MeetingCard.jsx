import React from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react'

const platformIcons = {
  zoom: '📹',
  meet: '🎥',
  teams: '👥',
  upload: '📁'
}

export default function MeetingCard({ meeting, variant = 'default' }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`
    }
    return `${minutes}m`
  }

  const actionItemCount = meeting.actionItems?.length || 0
  const decisionCount = meeting.decisions?.length || 0

  if (variant === 'compact') {
    return (
      <Link
        to={`/meeting/${meeting.id}`}
        className="card card-hover p-4 block transition-all duration-150"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-lg">{platformIcons[meeting.platform]}</span>
            <div>
              <h3 className="font-medium text-white">{meeting.title}</h3>
              <p className="text-sm text-text-muted">{formatDate(meeting.date)}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <StatusBadge status={meeting.processingStatus} />
            <ArrowRight className="h-4 w-4 text-text-muted" />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/meeting/${meeting.id}`}
      className="card card-hover p-6 block transition-all duration-150"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{platformIcons[meeting.platform]}</span>
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">{meeting.title}</h3>
            <div className="flex items-center space-x-4 text-sm text-text-muted">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(meeting.date)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(meeting.duration)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{meeting.participants.length}</span>
              </div>
            </div>
          </div>
        </div>
        <StatusBadge status={meeting.processingStatus} />
      </div>

      {meeting.processingStatus === 'complete' && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-text-muted">
              <span className="text-white font-medium">{actionItemCount}</span> action items
            </span>
            <span className="text-text-muted">
              <span className="text-white font-medium">{decisionCount}</span> decisions
            </span>
          </div>
          <ArrowRight className="h-5 w-5 text-text-muted" />
        </div>
      )}

      {meeting.processingStatus === 'processing' && (
        <div className="flex items-center space-x-2 text-sm text-text-muted">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
          <span>Processing with AI...</span>
        </div>
      )}
    </Link>
  )
}