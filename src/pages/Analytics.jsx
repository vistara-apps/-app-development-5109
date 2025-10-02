import React, { useState } from 'react'
import { TrendingUp, Users, Clock, CheckCircle, AlertTriangle, Calendar } from 'lucide-react'
import { format, subDays, startOfWeek, endOfWeek } from 'date-fns'
import { useApp } from '../context/AppContext'

export default function Analytics() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('30d')

  // Calculate analytics data
  const totalMeetings = state.meetings.length
  const totalActionItems = state.meetings.reduce((acc, meeting) => 
    acc + (meeting.actionItems?.length || 0), 0
  )
  const completedItems = state.meetings.reduce((acc, meeting) => 
    acc + (meeting.actionItems?.filter(item => item.status === 'complete').length || 0), 0
  )
  const overdueItems = state.meetings.reduce((acc, meeting) => 
    acc + (meeting.actionItems?.filter(item => {
      const isOverdue = new Date(item.dueDate) < new Date() && item.status !== 'complete'
      return isOverdue
    }).length || 0), 0
  )

  const completionRate = totalActionItems > 0 ? Math.round((completedItems / totalActionItems) * 100) : 0
  const avgMeetingDuration = totalMeetings > 0 ? 
    Math.round(state.meetings.reduce((acc, m) => acc + m.duration, 0) / totalMeetings / 60) : 0

  // Top contributors
  const contributorStats = state.users.map(user => {
    const userActionItems = state.meetings.reduce((acc, meeting) =>
      acc + (meeting.actionItems?.filter(item => item.assigneeId === user.id).length || 0), 0
    )
    const userCompleted = state.meetings.reduce((acc, meeting) =>
      acc + (meeting.actionItems?.filter(item => 
        item.assigneeId === user.id && item.status === 'complete'
      ).length || 0), 0
    )
    
    return {
      ...user,
      actionItems: userActionItems,
      completed: userCompleted,
      completionRate: userActionItems > 0 ? Math.round((userCompleted / userActionItems) * 100) : 0
    }
  }).filter(user => user.actionItems > 0)

  // Meeting efficiency (action items per meeting)
  const meetingEfficiency = state.meetings.map(meeting => ({
    title: meeting.title,
    date: meeting.date,
    actionItems: meeting.actionItems?.length || 0,
    decisions: meeting.decisions?.length || 0,
    participants: meeting.participants.length,
    efficiency: ((meeting.actionItems?.length || 0) + (meeting.decisions?.length || 0)) / meeting.participants.length
  })).sort((a, b) => b.efficiency - a.efficiency)

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text">Analytics</h1>
          <p className="text-text-muted mt-1">
            Insights into your team's meeting productivity and accountability.
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-surface border border-border rounded-lg px-3 py-2 text-text focus-ring"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{totalMeetings}</p>
              <p className="text-sm text-text-muted">Total Meetings</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-success mr-1" />
            <span className="text-success">+12%</span>
            <span className="text-text-muted ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{completionRate}%</p>
              <p className="text-sm text-text-muted">Completion Rate</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-success mr-1" />
            <span className="text-success">+5%</span>
            <span className="text-text-muted ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{avgMeetingDuration}m</p>
              <p className="text-sm text-text-muted">Avg Duration</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-text-muted">Target: 45m</span>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-error/10 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-error" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-text">{overdueItems}</p>
              <p className="text-sm text-text-muted">Overdue Items</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-error">Needs attention</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Action Items Trend */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Action Items Trend</h3>
          <div className="h-64 flex items-end justify-center space-x-2">
            {[12, 8, 15, 22, 18, 25, 30].map((value, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div
                  className="w-8 bg-primary rounded-t"
                  style={{ height: `${(value / 30) * 200}px` }}
                ></div>
                <span className="text-xs text-text-muted">
                  {format(subDays(new Date(), 6 - index), 'EEE')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Completion Rate */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Completion Rate by Day</h3>
          <div className="h-64 flex items-end justify-center space-x-2">
            {[75, 82, 68, 91, 78, 85, 72].map((value, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div
                  className="w-8 bg-success rounded-t"
                  style={{ height: `${(value / 100) * 200}px` }}
                ></div>
                <span className="text-xs text-text-muted">
                  {format(subDays(new Date(), 6 - index), 'EEE')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Contributors */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Top Contributors</h3>
          <div className="space-y-4">
            {contributorStats.slice(0, 5).map((contributor, index) => (
              <div key={contributor.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {contributor.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-text">{contributor.name}</p>
                    <p className="text-sm text-text-muted">
                      {contributor.actionItems} items, {contributor.completionRate}% complete
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-success rounded-full"
                      style={{ width: `${contributor.completionRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meeting Efficiency */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">Most Productive Meetings</h3>
          <div className="space-y-4">
            {meetingEfficiency.slice(0, 5).map((meeting, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-text truncate">{meeting.title}</p>
                  <p className="text-sm text-text-muted">
                    {meeting.actionItems} actions, {meeting.decisions} decisions
                  </p>
                </div>
                <div className="text-right ml-4">
                  <p className="text-sm font-medium text-text">
                    {meeting.efficiency.toFixed(1)} items/person
                  </p>
                  <p className="text-xs text-text-muted">
                    {format(new Date(meeting.date), 'MMM d')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-surface rounded-2xl border border-border p-6 shadow-card">
        <h3 className="text-lg font-semibold text-text mb-4">AI Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="font-medium text-success">Good Performance</span>
            </div>
            <p className="text-sm text-text">
              Your team's completion rate has improved by 15% this month. Keep up the great work!
            </p>
          </div>

          <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-5 h-5 text-warning" />
              <span className="font-medium text-warning">Optimize Meetings</span>
            </div>
            <p className="text-sm text-text">
              Consider reducing meeting frequency for Project Alpha - low action/decision ratio detected.
            </p>
          </div>

          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="font-medium text-primary">Growing Productivity</span>
            </div>
            <p className="text-sm text-text">
              Action items per meeting increased by 23% - your team is getting more done!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}