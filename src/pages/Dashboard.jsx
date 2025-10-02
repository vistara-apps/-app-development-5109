import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Calendar, CheckCircle, Clock, AlertTriangle, TrendingUp } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import MeetingCard from '../components/MeetingCard'
import ActionItemCard from '../components/ActionItemCard'
import StatCard from '../components/StatCard'
import UploadModal from '../components/UploadModal'

export default function Dashboard() {
  const { meetings, analytics } = useData()
  const [showUpload, setShowUpload] = React.useState(false)

  // Get recent meetings and upcoming action items
  const recentMeetings = meetings.slice(0, 3)
  const upcomingActionItems = meetings
    .flatMap(meeting => meeting.actionItems)
    .filter(item => item.status !== 'complete')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-h1 text-text">Dashboard</h1>
          <p className="text-textMuted mt-1">Track your meeting outcomes and action items</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Meeting</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Meetings"
          value={analytics.totalMeetings}
          icon={Calendar}
          trend="+2 this week"
          trendUp
        />
        <StatCard
          title="Action Items"
          value={analytics.totalActionItems}
          icon={CheckCircle}
          trend={`${analytics.completionRate}% complete`}
          trendUp={analytics.completionRate > 70}
        />
        <StatCard
          title="Pending"
          value={analytics.totalActionItems - analytics.completedActionItems - analytics.overdue}
          icon={Clock}
          trend="Due this week"
        />
        <StatCard
          title="Overdue"
          value={analytics.overdue}
          icon={AlertTriangle}
          trend="Need attention"
          urgent={analytics.overdue > 0}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Meetings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-h2 text-text">Recent Meetings</h2>
            <Link to="/meetings" className="text-primary hover:text-primaryHover text-sm font-medium">
              View all
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentMeetings.map(meeting => (
              <MeetingCard key={meeting.id} meeting={meeting} compact />
            ))}
            
            {recentMeetings.length === 0 && (
              <div className="card p-6 text-center">
                <Calendar className="w-8 h-8 text-textMuted mx-auto mb-2" />
                <p className="text-textMuted">No recent meetings</p>
                <button
                  onClick={() => setShowUpload(true)}
                  className="btn-primary mt-3"
                >
                  Upload your first meeting
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Action Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-h2 text-text">Upcoming Action Items</h2>
            <Link to="/meetings" className="text-primary hover:text-primaryHover text-sm font-medium">
              View all
            </Link>
          </div>
          
          <div className="space-y-3">
            {upcomingActionItems.map(item => {
              const meeting = meetings.find(m => m.actionItems.some(ai => ai.id === item.id))
              return (
                <ActionItemCard 
                  key={item.id} 
                  actionItem={item} 
                  meetingTitle={meeting?.title}
                  compact 
                />
              )
            })}
            
            {upcomingActionItems.length === 0 && (
              <div className="card p-6 text-center">
                <CheckCircle className="w-8 h-8 text-textMuted mx-auto mb-2" />
                <p className="text-textMuted">No pending action items</p>
                <p className="text-caption mt-1">All caught up! 🎉</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </div>
  )
}