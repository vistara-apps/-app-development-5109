import React, { useState } from 'react'
import { Calendar, User, Edit, Check, X, AlertTriangle } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function ActionItemCard({ 
  actionItem, 
  meetingTitle = null, 
  onUpdate = null, 
  compact = false,
  showMeeting = true 
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    title: actionItem.title,
    assignee: actionItem.assignee,
    dueDate: actionItem.dueDate?.split('T')[0] || '',
    status: actionItem.status,
    priority: actionItem.priority
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const isOverdue = actionItem.status !== 'complete' && new Date(actionItem.dueDate) < new Date()
  const isDueSoon = !isOverdue && actionItem.status !== 'complete' && 
    new Date(actionItem.dueDate) <= new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editData)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData({
      title: actionItem.title,
      assignee: actionItem.assignee,
      dueDate: actionItem.dueDate?.split('T')[0] || '',
      status: actionItem.status,
      priority: actionItem.priority
    })
    setIsEditing(false)
  }

  const toggleComplete = () => {
    if (onUpdate) {
      onUpdate({ 
        status: actionItem.status === 'complete' ? 'pending' : 'complete' 
      })
    }
  }

  if (isEditing) {
    return (
      <div className="card p-6">
        <div className="space-y-4">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Action item title"
          />
          
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={editData.assignee}
              onChange={(e) => setEditData({ ...editData, assignee: e.target.value })}
              className="px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Assignee"
            />
            
            <input
              type="date"
              value={editData.dueDate}
              onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
              className="px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <select
              value={editData.status}
              onChange={(e) => setEditData({ ...editData, status: e.target.value })}
              className="px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="complete">Complete</option>
            </select>
            
            <select
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
              className="px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
              <Check className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button onClick={handleCancel} className="btn-secondary flex items-center space-x-2">
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`card p-4 sm:p-6 ${isOverdue ? 'border-error' : isDueSoon ? 'border-warning' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          {onUpdate && (
            <button
              onClick={toggleComplete}
              className={`
                mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                ${actionItem.status === 'complete' 
                  ? 'bg-accent border-accent' 
                  : 'border-border hover:border-accent'
                }
              `}
            >
              {actionItem.status === 'complete' && <Check className="w-3 h-3 text-white" />}
            </button>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className={`font-medium mb-1 ${actionItem.status === 'complete' ? 'text-textMuted line-through' : 'text-text'}`}>
              {actionItem.title}
            </h4>
            
            {actionItem.description && !compact && (
              <p className="text-textMuted text-sm mb-2">{actionItem.description}</p>
            )}
            
            {showMeeting && meetingTitle && (
              <p className="text-textMuted text-xs mb-2">From: {meetingTitle}</p>
            )}
            
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <div className="flex items-center space-x-1 text-textMuted">
                <User className="w-4 h-4" />
                <span>{actionItem.assignee}</span>
              </div>
              
              <div className={`flex items-center space-x-1 ${isOverdue ? 'text-error' : isDueSoon ? 'text-warning' : 'text-textMuted'}`}>
                <Calendar className="w-4 h-4" />
                <span>{formatDate(actionItem.dueDate)}</span>
                {isOverdue && <AlertTriangle className="w-4 h-4" />}
              </div>
              
              <StatusBadge status={actionItem.status} />
              
              <span className={`
                px-2 py-1 rounded-full text-xs font-medium
                ${actionItem.priority === 'high' ? 'bg-error/20 text-error' :
                  actionItem.priority === 'medium' ? 'bg-warning/20 text-warning' :
                  'bg-gray-800 text-gray-300'}
              `}>
                {actionItem.priority}
              </span>
            </div>
          </div>
        </div>
        
        {onUpdate && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-textMuted hover:text-text hover:bg-surfaceHover rounded-md transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
        )}
      </div>
      
      {actionItem.confidence && actionItem.confidence < 0.9 && !compact && (
        <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded-md">
          <p className="text-warning text-xs">
            Low confidence ({Math.round(actionItem.confidence * 100)}%) - Please review for accuracy
          </p>
        </div>
      )}
    </div>
  )
}