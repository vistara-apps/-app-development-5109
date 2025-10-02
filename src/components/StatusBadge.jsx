import React from 'react'

const statusConfig = {
  pending: {
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    label: 'Pending'
  },
  'in-progress': {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    label: 'In Progress'
  },
  complete: {
    color: 'bg-green-100 text-green-800 border-green-200',
    label: 'Complete'
  },
  overdue: {
    color: 'bg-red-100 text-red-800 border-red-200',
    label: 'Overdue'
  },
  processing: {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'Processing'
  }
}

export default function StatusBadge({ status, className = '' }) {
  const config = statusConfig[status] || statusConfig.pending

  return (
    <span className={`
      inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border
      ${config.color} ${className}
    `}>
      {config.label}
    </span>
  )
}