import React from 'react'
import StatusBadge from './StatusBadge'
import { Calendar, User, AlertTriangle } from 'lucide-react'

export default function ActionItemCard({ actionItem, compact = false, variant = 'default' }) {
  const isOverdue = variant === 'overdue' || (
    actionItem.status !== 'complete' && 
    new Date(actionItem.dueDate) < new Date()
  )

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const priorityColors = {
    high: 'text-error',
    medium: 'text-warning',
    low: 'text-accent'
  }

  if (compact) {
    return (
      <div className={`card p-4 ${isOverdue ? 'border-error/50' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-medium text-white text-sm leading-tight">
            {actionItem.title}
          </h4>
          {isOverdue && <AlertTriangle className="h-4 w-4 text-error flex-shrink-0 ml-2" />}
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-3 text-text-muted">
            <div className="flex items-center space-x-1">
              <User className="h-3 w-3" />
              <span>{actionItem.assignee}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span className={isOverdue ? 'text-error' : ''}>
                {formatDate(actionItem.dueDate)}
              </span>
            </div>
          </div>
          <StatusBadge status={actionItem.status} size="sm" />
        </div>
      </div>
    )
  }

  return (
    <div className={`card p-6 ${isOverdue ? 'border-error/50' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-semibold text-white">{actionItem.title}</h4>
            {isOverdue && <AlertTriangle className="h-5 w-5 text-error flex-shrink-0 ml-2" />}
          </div>
          
          {actionItem.description && (
            <p className="text-text-muted text-sm mb-3">{actionItem.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1 text-text-muted">
            <User className="h-4 w-4" />
            <span>{actionItem.assignee}</span>
          </div>
          <div className="flex items-center space-x-1 text-text-muted">
            <Calendar className="h-4 w-4" />
            <span className={isOverdue ? 'text-error' : ''}>
              {formatDate(actionItem.dueDate)}
            </span>
          </div>
          <span className={`text-xs font-medium capitalize ${priorityColors[actionItem.priority]}`}>
            {actionItem.priority}
          </span>
        </div>
        <StatusBadge status={actionItem.status} />
      </div>
      
      {actionItem.confidence && (
        <div className="mt-2 text-xs text-text-muted">
          Confidence: {Math.round(actionItem.confidence * 100)}%
        </div>
      )}
    </div>
  )
}