import React from 'react'
import { CheckCircle, Clock, AlertCircle, Loader } from 'lucide-react'

export default function StatusBadge({ status }) {
  const statusConfig = {
    pending: {
      label: 'Pending',
      className: 'status-pending',
      icon: Clock
    },
    'in-progress': {
      label: 'In Progress',
      className: 'status-in-progress',
      icon: Clock
    },
    complete: {
      label: 'Complete',
      className: 'status-complete',
      icon: CheckCircle
    },
    overdue: {
      label: 'Overdue',
      className: 'status-overdue',
      icon: AlertCircle
    },
    processing: {
      label: 'Processing',
      className: 'status-in-progress',
      icon: Loader
    },
    failed: {
      label: 'Failed',
      className: 'status-overdue',
      icon: AlertCircle
    }
  }

  const config = statusConfig[status] || statusConfig.pending
  const Icon = config.icon

  return (
    <span className={`${config.className} flex items-center space-x-1`}>
      <Icon className={`w-3 h-3 ${status === 'processing' ? 'animate-spin' : ''}`} />
      <span>{config.label}</span>
    </span>
  )
}