import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMeeting } from '../context/MeetingContext'
import ActionItemCard from '../components/ActionItemCard'
import StatusBadge from '../components/StatusBadge'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Users, 
  ExternalLink,
  Edit,
  Save,
  X
} from 'lucide-react'

export default function Meeting() {
  const { id } = useParams()
  const { meetings, updateActionItem } = useMeeting()
  const [editingItem, setEditingItem] = useState(null)
  const [editForm, setEditForm] = useState({})

  const meeting = meetings.find(m => m.id === id)

  if (!meeting) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <h2 className="text-xl font-semibold text-white mb-2">Meeting Not Found</h2>
          <p className="text-text-muted mb-4">The meeting you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  const handleEditItem = (item) => {
    setEditingItem(item.id)
    setEditForm({
      title: item.title,
      description: item.description,
      assignee: item.assignee,
      dueDate: item.dueDate,
      priority: item.priority
    })
  }

  const handleSaveEdit = () => {
    updateActionItem(meeting.id, editingItem, editForm)
    setEditingItem(null)
    setEditForm({})
  }

  const handleCancelEdit = () => {
    setEditingItem(null)
    setEditForm({})
  }

  const handleFormChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleStatusChange = (itemId, newStatus) => {
    updateActionItem(meeting.id, itemId, { status: newStatus })
  }

  if (meeting.processingStatus === 'processing') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Processing Meeting</h2>
          <p className="text-text-muted">AI is extracting action items and decisions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-text-muted hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>
        
        <h1 className="text-3xl font-semibold text-white mb-4">{meeting.title}</h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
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
            <span>{meeting.participants.length} participants</span>
          </div>
          <StatusBadge status={meeting.processingStatus} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="xl:col-span-2 space-y-8">
          {/* Decisions */}
          {meeting.decisions && meeting.decisions.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-white mb-4">
                Key Decisions ({meeting.decisions.length})
              </h2>
              <div className="space-y-4">
                {meeting.decisions.map((decision) => (
                  <div key={decision.id} className="card p-6">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-white font-medium">{decision.text}</p>
                      <span className="text-xs text-text-muted bg-surface-hover px-2 py-1 rounded">
                        {decision.timestamp}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-muted">
                        Confidence: {Math.round(decision.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Action Items */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">
              Action Items ({meeting.actionItems.length})
            </h2>
            <div className="space-y-4">
              {meeting.actionItems.length === 0 ? (
                <div className="card p-6 text-center">
                  <p className="text-text-muted">No action items found in this meeting.</p>
                </div>
              ) : (
                meeting.actionItems.map((item) => (
                  <div key={item.id} className="card p-6">
                    {editingItem === item.id ? (
                      /* Edit form */
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-text-muted mb-2">
                            Title
                          </label>
                          <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => handleFormChange('title', e.target.value)}
                            className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white focus:outline-none focus-ring"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-muted mb-2">
                            Description
                          </label>
                          <textarea
                            value={editForm.description}
                            onChange={(e) => handleFormChange('description', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white focus:outline-none focus-ring"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-text-muted mb-2">
                              Assignee
                            </label>
                            <input
                              type="text"
                              value={editForm.assignee}
                              onChange={(e) => handleFormChange('assignee', e.target.value)}
                              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white focus:outline-none focus-ring"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-text-muted mb-2">
                              Due Date
                            </label>
                            <input
                              type="date"
                              value={editForm.dueDate}
                              onChange={(e) => handleFormChange('dueDate', e.target.value)}
                              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white focus:outline-none focus-ring"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-text-muted mb-2">
                              Priority
                            </label>
                            <select
                              value={editForm.priority}
                              onChange={(e) => handleFormChange('priority', e.target.value)}
                              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white focus:outline-none focus-ring"
                            >
                              <option value="low">Low</option>
                              <option value="medium">Medium</option>
                              <option value="high">High</option>
                            </select>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button onClick={handleSaveEdit} className="btn-primary">
                            <Save className="h-4 w-4 mr-2" />
                            Save
                          </button>
                          <button onClick={handleCancelEdit} className="btn-secondary">
                            <X className="h-4 w-4 mr-2" />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Display view */
                      <div>
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-medium text-white">{item.title}</h3>
                          <button
                            onClick={() => handleEditItem(item)}
                            className="p-1 text-text-muted hover:text-white transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                        </div>
                        
                        {item.description && (
                          <p className="text-text-muted mb-4">{item.description}</p>
                        )}
                        
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <div className="text-sm">
                            <span className="text-text-muted">Assigned to:</span>
                            <span className="ml-1 text-white">{item.assignee}</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-text-muted">Due:</span>
                            <span className="ml-1 text-white">
                              {new Date(item.dueDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="text-sm">
                            <span className="text-text-muted">Priority:</span>
                            <span className={`ml-1 capitalize ${
                              item.priority === 'high' ? 'text-error' :
                              item.priority === 'medium' ? 'text-warning' :
                              'text-accent'
                            }`}>
                              {item.priority}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-text-muted">Status:</span>
                            <select
                              value={item.status}
                              onChange={(e) => handleStatusChange(item.id, e.target.value)}
                              className="px-2 py-1 bg-surface-hover border border-border rounded text-sm text-white focus:outline-none focus-ring"
                            >
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="complete">Complete</option>
                            </select>
                          </div>
                          <span className="text-xs text-text-muted">
                            Confidence: {Math.round(item.confidence * 100)}%
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Participants */}
          <div className="card p-6">
            <h3 className="text-lg font-medium text-white mb-4">Participants</h3>
            <div className="space-y-2">
              {meeting.participants.map((participant, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary text-sm font-medium">
                      {participant.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-white">{participant}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Meeting Info */}
          <div className="card p-6">
            <h3 className="text-lg font-medium text-white mb-4">Meeting Info</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-text-muted">Platform:</span>
                <span className="ml-2 text-white capitalize">{meeting.platform}</span>
              </div>
              <div>
                <span className="text-text-muted">Duration:</span>
                <span className="ml-2 text-white">{formatDuration(meeting.duration)}</span>
              </div>
              <div>
                <span className="text-text-muted">Processed:</span>
                <span className="ml-2 text-white">
                  {new Date(meeting.date).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-medium text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/integrations" className="btn-secondary w-full text-center">
                <ExternalLink className="h-4 w-4 mr-2" />
                Sync to Tools
              </Link>
              <button className="btn-ghost w-full">
                Export Summary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}