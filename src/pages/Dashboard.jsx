import React from 'react'
import { Link } from 'react-router-dom'
import { useMeeting } from '../context/MeetingContext'
import MeetingCard from '../components/MeetingCard'
import ActionItemCard from '../components/ActionItemCard'
import StatusBadge from '../components/StatusBadge'
import { Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function Dashboard() {
  const { meetings } = useMeeting()

  // Calculate dashboard stats
  const allActionItems = meetings.flatMap(meeting => meeting.actionItems)
  const completedItems = allActionItems.filter(item => item.status === 'complete')
  const overdue = allActionItems.filter(item => {
    if (item.status === 'complete') return false
    return new Date(item.dueDate) < new Date()
  })
  const dueToday = allActionItems.filter(item => {
    if (item.status === 'complete') return false
    const today = new Date().toISOString().split('T')[0]
    return item.dueDate === today
  })

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Dashboard</h1>
        <p className="text-text-muted">
          Overview of your meetings and action items
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Total Meetings</p>
              <p className="text-2xl font-semibold text-white">{meetings.length}</p>
            </div>
            <Clock className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Action Items</p>
              <p className="text-2xl font-semibold text-white">{allActionItems.length}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Completed</p>
              <p className="text-2xl font-semibold text-white">{completedItems.length}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Overdue</p>
              <p className="text-2xl font-semibold text-white">{overdue.length}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-error" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent meetings */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Meetings</h2>
            <Link
              to="/upload"
              className="inline-flex items-center space-x-2 btn-primary"
            >
              <Plus className="h-4 w-4" />
              <span>Upload Meeting</span>
            </Link>
          </div>
          
          <div className="space-y-4">
            {meetings.length === 0 ? (
              <div className="card p-8 text-center">
                <p className="text-text-muted mb-4">No meetings yet</p>
                <Link to="/upload" className="btn-primary">
                  Upload your first meeting
                </Link>
              </div>
            ) : (
              meetings.slice(0, 5).map((meeting) => (
                <MeetingCard key={meeting.id} meeting={meeting} />
              ))
            )}
          </div>
        </div>

        {/* Action items */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">Upcoming Action Items</h2>
          
          <div className="space-y-4">
            {dueToday.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-warning mb-3">Due Today</h3>
                <div className="space-y-3">
                  {dueToday.map((item) => (
                    <ActionItemCard key={item.id} actionItem={item} compact />
                  ))}
                </div>
              </div>
            )}
            
            {overdue.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-error mb-3">Overdue</h3>
                <div className="space-y-3">
                  {overdue.slice(0, 3).map((item) => (
                    <ActionItemCard key={item.id} actionItem={item} compact variant="overdue" />
                  ))}
                </div>
              </div>
            )}
            
            {allActionItems.filter(item => 
              item.status === 'pending' && 
              new Date(item.dueDate) >= new Date() &&
              !dueToday.includes(item)
            ).slice(0, 5).map((item) => (
              <ActionItemCard key={item.id} actionItem={item} compact />
            ))}
            
            {allActionItems.length === 0 && (
              <div className="card p-6 text-center">
                <p className="text-text-muted">No action items yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}