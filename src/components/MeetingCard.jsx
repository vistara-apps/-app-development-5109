import React from 'react'
import { Calendar, Clock, Users, Mic } from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import StatusBadge from './StatusBadge'

const platformIcons = {
  zoom: '📹',
  meet: '📱',
  teams: '💻',
  upload: '📁'
}

export default function MeetingCard({ meeting, variant = 'default', onClick }) {
  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  if (variant === 'compact') {
    return (
      <div 
        onClick={onClick}
        className="bg-surface rounded-lg border border-border p-4 hover:bg-surface-hover 
                   transition-colors cursor-pointer animate-fade-in"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <span className="text-2xl">{platformIcons[meeting.platform]}</span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium text-text truncate">{meeting.title}</h3>
              <p className="text-xs text-text-muted">
                {format(new Date(meeting.date), 'MMM d, h:mm a')}
              </p>
            </div>
          </div>
          <StatusBadge status={meeting.processingStatus} />
        </div>
      </div>
    )
  }

  return (
    <div 
      onClick={onClick}
      className="bg-surface rounded-2xl border border-border p-6 hover:bg-surface-hover 
                 transition-all duration-150 cursor-pointer shadow-card hover:shadow-float 
                 animate-slide-up group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <span className="text-2xl">{platformIcons[meeting.platform]}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text group-hover:text-primary transition-colors">
              {meeting.title}
            </h3>
            <p className="text-sm text-text-muted capitalize">{meeting.platform}</p>
          </div>
        </div>
        <StatusBadge status={meeting.processingStatus} />
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-text-muted">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">{format(new Date(meeting.date), 'MMM d, yyyy')}</span>
        </div>
        <div className="flex items-center space-x-2 text-text-muted">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{formatDuration(meeting.duration)}</span>
        </div>
        <div className="flex items-center space-x-2 text-text-muted">
          <Users className="w-4 h-4" />
          <span className="text-sm">{meeting.participants.length} people</span>
        </div>
      </div>

      {/* Action Items Preview */}
      {meeting.actionItems && meeting.actionItems.length > 0 && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">
              {meeting.actionItems.length} action item{meeting.actionItems.length !== 1 ? 's' : ''}
            </span>
            <div className="flex -space-x-1">
              {meeting.actionItems.slice(0, 3).map((item, index) => (
                <div
                  key={item.id}
                  className={`w-6 h-6 rounded-full border-2 border-surface flex items-center justify-center text-xs font-medium ${
                    item.status === 'complete' ? 'bg-success text-white' :
                    item.status === 'overdue' ? 'bg-error text-white' :
                    'bg-primary/20 text-primary'
                  }`}
                  title={item.assigneeName}
                >
                  {item.assigneeName.charAt(0)}
                </div>
              ))}
              {meeting.actionItems.length > 3 && (
                <div className="w-6 h-6 rounded-full border-2 border-surface bg-text-muted text-surface text-xs font-medium flex items-center justify-center">
                  +{meeting.actionItems.length - 3}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Processing State */}
      {meeting.processingStatus === 'processing' && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-warning">
            <Mic className="w-4 h-4 animate-pulse" />
            <span className="text-sm">Processing recording...</span>
          </div>
        </div>
      )}
    </div>
  )
}