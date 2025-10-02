import React, { useState } from 'react'
import { Calendar, User, Clock, ExternalLink, Edit2, Check, X } from 'lucide-react'
import { format, isPast } from 'date-fns'
import { useApp } from '../context/AppContext'
import StatusBadge from './StatusBadge'
import Button from './Button'

export default function ActionItemCard({ actionItem, variant = 'default' }) {
  const { dispatch } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    title: actionItem.title,
    description: actionItem.description,
    dueDate: format(new Date(actionItem.dueDate), 'yyyy-MM-dd'),
    priority: actionItem.priority,
    status: actionItem.status
  })

  const isOverdue = isPast(new Date(actionItem.dueDate)) && actionItem.status !== 'complete'

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_ACTION_ITEM',
      payload: {
        id: actionItem.id,
        ...editForm,
        dueDate: new Date(editForm.dueDate)
      }
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm({
      title: actionItem.title,
      description: actionItem.description,
      dueDate: format(new Date(actionItem.dueDate), 'yyyy-MM-dd'),
      priority: actionItem.priority,
      status: actionItem.status
    })
    setIsEditing(false)
  }

  const toggleStatus = () => {
    const newStatus = actionItem.status === 'complete' ? 'pending' : 'complete'
    dispatch({
      type: 'UPDATE_ACTION_ITEM',
      payload: {
        id: actionItem.id,
        status: newStatus
      }
    })
  }

  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-red-400'
  }

  if (variant === 'compact') {
    return (
      <div className={`bg-surface rounded-lg border p-4 ${
        isOverdue ? 'border-error bg-error/5' : 'border-border'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <button
              onClick={toggleStatus}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center touch-target focus-ring ${
                actionItem.status === 'complete'
                  ? 'bg-success border-success text-white'
                  : 'border-border hover:border-primary'
              }`}
            >
              {actionItem.status === 'complete' && <Check className="w-3 h-3" />}
            </button>
            <div className="min-w-0 flex-1">
              <h4 className={`text-sm font-medium truncate ${
                actionItem.status === 'complete' ? 'text-text-muted line-through' : 'text-text'
              }`}>
                {actionItem.title}
              </h4>
              <p className="text-xs text-text-muted">{actionItem.assigneeName}</p>
            </div>
          </div>
          <StatusBadge status={isOverdue ? 'overdue' : actionItem.status} />
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-surface rounded-2xl border p-6 shadow-card ${
      isOverdue ? 'border-error bg-error/5' : 'border-border'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          <button
            onClick={toggleStatus}
            className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center mt-1 touch-target focus-ring ${
              actionItem.status === 'complete'
                ? 'bg-success border-success text-white'
                : 'border-border hover:border-primary'
            }`}
          >
            {actionItem.status === 'complete' && <Check className="w-4 h-4" />}
          </button>
          <div className="min-w-0 flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring"
                  placeholder="Action item title"
                />
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows={2}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring resize-none"
                  placeholder="Description"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="date"
                    value={editForm.dueDate}
                    onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                    className="bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring"
                  />
                  <select
                    value={editForm.priority}
                    onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                    className="bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="complete">Complete</option>
                  </select>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleSave}>
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h3 className={`text-lg font-semibold mb-2 ${
                  actionItem.status === 'complete' ? 'text-text-muted line-through' : 'text-text'
                }`}>
                  {actionItem.title}
                </h3>
                <p className="text-text-muted text-sm mb-3">{actionItem.description}</p>
              </>
            )}
          </div>
        </div>
        
        {!isEditing && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 rounded-lg hover:bg-surface-hover focus-ring touch-target"
              title="Edit action item"
            >
              <Edit2 className="w-4 h-4 text-text-muted" />
            </button>
            <StatusBadge status={isOverdue ? 'overdue' : actionItem.status} />
          </div>
        )}
      </div>

      {!isEditing && (
        <>
          {/* Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center space-x-2 text-text-muted">
              <User className="w-4 h-4" />
              <span className="text-sm">{actionItem.assigneeName}</span>
            </div>
            <div className="flex items-center space-x-2 text-text-muted">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{format(new Date(actionItem.dueDate), 'MMM d, yyyy')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className={`w-4 h-4 ${priorityColors[actionItem.priority]}`} />
              <span className={`text-sm capitalize ${priorityColors[actionItem.priority]}`}>
                {actionItem.priority} priority
              </span>
            </div>
          </div>

          {/* Sync Status */}
          {actionItem.syncedToTools && actionItem.syncedToTools.length > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Synced to:</span>
                <div className="flex items-center space-x-2">
                  {actionItem.syncedToTools.map((tool) => (
                    <div
                      key={tool.type}
                      className="inline-flex items-center space-x-1 px-2 py-1 bg-success/10 text-success rounded-md text-xs"
                    >
                      <span className="capitalize">{tool.type}</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Confidence Score */}
          {actionItem.confidence < 0.9 && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-warning rounded-full"></div>
                <span className="text-sm text-warning">
                  Low confidence extraction ({Math.round(actionItem.confidence * 100)}%) - please review
                </span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}