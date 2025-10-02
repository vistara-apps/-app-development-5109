import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Users, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function MeetingCard({ meeting, compact = false }) {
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

  const completedItems = meeting.actionItems?.filter(item => item.status === 'complete').length || 0
  const totalItems = meeting.actionItems?.length || 0

  return (
    <Link to={`/meetings/${meeting.id}`} className="block">
      <div className="card-hover p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-text font-semibold truncate">{meeting.title}</h3>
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
                <span>{meeting.participants.length}</span>
              </div>
            </div>
          </div>
          
          <StatusBadge status={meeting.processingStatus} />
        </div>

        {!compact && (
          <>
            {/* Participants */}
            <div className="mb-4">
              <div className="flex -space-x-2">
                {meeting.participants.slice(0, 3).map((participant, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 bg-primary/20 rounded-full border-2 border-surface flex items-center justify-center"
                    title={participant}
                  >
                    <span className="text-xs text-primary font-medium">
                      {participant.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                ))}
                {meeting.participants.length > 3 && (
                  <div className="w-8 h-8 bg-surface border-2 border-border rounded-full flex items-center justify-center">
                    <span className="text-xs text-textMuted">+{meeting.participants.length - 3}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-textMuted">
                  {meeting.decisions?.length || 0} decisions
                </span>
                <span className="text-textMuted">
                  {totalItems} action items
                </span>
              </div>
              
              {totalItems > 0 && (
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-surface rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(completedItems / totalItems) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-textMuted">
                    {completedItems}/{totalItems}
                  </span>
                </div>
              )}
            </div>
          </>
        )}

        {compact && totalItems > 0 && (
          <div className="flex items-center justify-between mt-2">
            <span className="text-textMuted text-sm">{totalItems} action items</span>
            <span className="text-textMuted text-sm">{completedItems} completed</span>
          </div>
        )}
      </div>
    </Link>
  )
}