import React from 'react'
import { useMeeting } from '../context/MeetingContext'
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Users, 
  AlertTriangle,
  Download
} from 'lucide-react'

export default function Analytics() {
  const { meetings } = useMeeting()

  // Calculate analytics
  const allActionItems = meetings.flatMap(meeting => meeting.actionItems)
  const completedItems = allActionItems.filter(item => item.status === 'complete')
  const overdueItems = allActionItems.filter(item => {
    if (item.status === 'complete') return false
    return new Date(item.dueDate) < new Date()
  })

  const completionRate = allActionItems.length > 0 
    ? Math.round((completedItems.length / allActionItems.length) * 100)
    : 0

  // Group by assignee
  const assigneeStats = allActionItems.reduce((acc, item) => {
    if (!acc[item.assignee]) {
      acc[item.assignee] = { total: 0, completed: 0 }
    }
    acc[item.assignee].total++
    if (item.status === 'complete') {
      acc[item.assignee].completed++
    }
    return acc
  }, {})

  const topPerformers = Object.entries(assigneeStats)
    .map(([name, stats]) => ({
      name,
      ...stats,
      rate: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
    }))
    .sort((a, b) => b.rate - a.rate)

  // Meeting efficiency (meetings with action items vs without)
  const meetingsWithActions = meetings.filter(m => m.actionItems.length > 0).length
  const efficiency = meetings.length > 0 
    ? Math.round((meetingsWithActions / meetings.length) * 100)
    : 0

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white mb-2">Analytics</h1>
            <p className="text-text-muted">
              Insights into your meeting productivity and team accountability
            </p>
          </div>
          <button className="btn-secondary">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Total Meetings</p>
              <p className="text-3xl font-semibold text-white">{meetings.length}</p>
              <p className="text-xs text-accent mt-1">This month</p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Completion Rate</p>
              <p className="text-3xl font-semibold text-white">{completionRate}%</p>
              <p className="text-xs text-accent mt-1">+5% from last month</p>
            </div>
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Overdue Items</p>
              <p className="text-3xl font-semibold text-white">{overdueItems.length}</p>
              <p className="text-xs text-error mt-1">-2 from last week</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-error" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Meeting Efficiency</p>
              <p className="text-3xl font-semibold text-white">{efficiency}%</p>
              <p className="text-xs text-text-muted mt-1">Meetings with outcomes</p>
            </div>
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Team performance */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Team Performance</h3>
          <div className="space-y-4">
            {topPerformers.length === 0 ? (
              <p className="text-text-muted text-center py-8">No data available yet</p>
            ) : (
              topPerformers.map((performer, index) => (
                <div key={performer.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary text-sm font-medium">
                        {performer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{performer.name}</p>
                      <p className="text-text-muted text-sm">
                        {performer.completed} of {performer.total} completed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-semibold ${
                      performer.rate >= 80 ? 'text-success' :
                      performer.rate >= 60 ? 'text-warning' :
                      'text-error'
                    }`}>
                      {performer.rate}%
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Action item trends */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Action Item Breakdown</h3>
          <div className="space-y-6">
            {/* Status distribution */}
            <div>
              <h4 className="text-sm font-medium text-text-muted mb-3">By Status</h4>
              <div className="space-y-3">
                {[
                  { status: 'pending', label: 'Pending', color: 'bg-warning' },
                  { status: 'in-progress', label: 'In Progress', color: 'bg-primary' },
                  { status: 'complete', label: 'Complete', color: 'bg-success' },
                ].map(({ status, label, color }) => {
                  const count = allActionItems.filter(item => item.status === status).length
                  const percentage = allActionItems.length > 0 
                    ? Math.round((count / allActionItems.length) * 100)
                    : 0
                  
                  return (
                    <div key={status} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${color}`} />
                        <span className="text-white text-sm">{label}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-text-muted text-sm">{count}</span>
                        <span className="text-white text-sm font-medium">{percentage}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Priority distribution */}
            <div>
              <h4 className="text-sm font-medium text-text-muted mb-3">By Priority</h4>
              <div className="space-y-3">
                {[
                  { priority: 'high', label: 'High', color: 'bg-error' },
                  { priority: 'medium', label: 'Medium', color: 'bg-warning' },
                  { priority: 'low', label: 'Low', color: 'bg-accent' },
                ].map(({ priority, label, color }) => {
                  const count = allActionItems.filter(item => item.priority === priority).length
                  const percentage = allActionItems.length > 0 
                    ? Math.round((count / allActionItems.length) * 100)
                    : 0
                  
                  return (
                    <div key={priority} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${color}`} />
                        <span className="text-white text-sm">{label}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-text-muted text-sm">{count}</span>
                        <span className="text-white text-sm font-medium">{percentage}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights and recommendations */}
      <div className="mt-8 card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">📊 Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-accent">Meeting Productivity</h4>
            <ul className="text-sm text-text-muted space-y-1">
              <li>• {efficiency}% of meetings produced actionable outcomes</li>
              <li>• Average of {Math.round(allActionItems.length / Math.max(meetings.length, 1))} action items per meeting</li>
              <li>• {meetings.filter(m => m.decisions?.length > 0).length} meetings included key decisions</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-warning">Areas for Improvement</h4>
            <ul className="text-sm text-text-muted space-y-1">
              {overdueItems.length > 0 && (
                <li>• Focus on reducing {overdueItems.length} overdue action items</li>
              )}
              {completionRate < 70 && (
                <li>• Consider setting up automated reminders to improve completion rate</li>
              )}
              {efficiency < 80 && (
                <li>• Review meeting agendas to ensure actionable outcomes</li>
              )}
              {topPerformers.some(p => p.rate < 50) && (
                <li>• Some team members may need additional support with task completion</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}