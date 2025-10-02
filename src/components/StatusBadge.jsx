import React from 'react'

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'bg-warning/20 text-warning border-warning/30'
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-primary/20 text-primary border-primary/30'
  },
  complete: {
    label: 'Complete',
    className: 'bg-success/20 text-success border-success/30'
  },
  overdue: {
    label: 'Overdue',
    className: 'bg-error/20 text-error border-error/30'
  },
  processing: {
    label: 'Processing',
    className: 'bg-primary/20 text-primary border-primary/30'
  },
  failed: {
    label: 'Failed',
    className: 'bg-error/20 text-error border-error/30'
  }
}

export default function StatusBadge({ status, size = 'default' }) {
  const config = statusConfig[status] || statusConfig.pending
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    default: 'px-2.5 py-1 text-xs'
  }

  return (
    <span className={`
      inline-flex items-center font-medium rounded-full border
      ${config.className}
      ${sizeClasses[size]}
    `}>
      {config.label}
    </span>
  )
}