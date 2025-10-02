import React, { useState } from 'react'
import { Search, Filter, Plus, Calendar } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import MeetingCard from '../components/MeetingCard'
import UploadModal from '../components/UploadModal'

export default function Meetings() {
  const { meetings } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showUpload, setShowUpload] = useState(false)

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meeting.participants.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = filterStatus === 'all' || meeting.processingStatus === filterStatus
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-h1 text-text">Meetings</h1>
          <p className="text-textMuted mt-1">{meetings.length} meetings processed</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Meeting</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
          <input
            type="text"
            placeholder="Search meetings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-textMuted" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="complete">Complete</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Meetings List */}
      <div className="space-y-4">
        {filteredMeetings.map(meeting => (
          <MeetingCard key={meeting.id} meeting={meeting} />
        ))}
        
        {filteredMeetings.length === 0 && (
          <div className="card p-8 text-center">
            <Calendar className="w-12 h-12 text-textMuted mx-auto mb-4" />
            <h3 className="text-h3 text-text mb-2">
              {searchTerm || filterStatus !== 'all' ? 'No meetings found' : 'No meetings yet'}
            </h3>
            <p className="text-textMuted mb-4">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria' 
                : 'Upload your first meeting recording to get started'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <button
                onClick={() => setShowUpload(true)}
                className="btn-primary"
              >
                Upload Meeting
              </button>
            )}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </div>
  )
}