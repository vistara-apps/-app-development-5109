import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, TrendingDown, Calendar, CheckCircle, Clock, AlertTriangle } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import StatCard from '../components/StatCard'

export default function Analytics() {
  const { meetings, analytics } = useData()

  // Prepare chart data
  const monthlyData = [
    { month: 'Oct', meetings: 8, actionItems: 32, completed: 28 },
    { month: 'Nov', meetings: 12, actionItems: 48, completed: 38 },
    { month: 'Dec', meetings: 15, actionItems: 60, completed: 52 },
    { month: 'Jan', meetings: meetings.length, actionItems: analytics.totalActionItems, completed: analytics.completedActionItems },
  ]

  const statusData = [
    { name: 'Completed', value: analytics.completedActionItems, color: '#22c55e' },
    { name: 'In Progress', value: analytics.totalActionItems - analytics.completedActionItems - analytics.overdue, color: '#3b82f6' },
    { name: 'Overdue', value: analytics.overdue, color: '#ef4444' },
  ]

  const participantData = [
    { name: 'John Doe', actionItems: 8, completed: 7, onTime: 87 },
    { name: 'Sarah Wilson', actionItems: 12, completed: 9, onTime: 75 },
    { name: 'Mike Chen', actionItems: 6, completed: 6, onTime: 100 },
    { name: 'Alex Johnson', actionItems: 4, completed: 3, onTime: 75 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-text">Analytics</h1>
        <p className="text-textMuted mt-1">Insights into your meeting productivity and team accountability</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Meetings"
          value={analytics.totalMeetings}
          icon={Calendar}
          trend="+25% vs last month"
          trendUp
        />
        <StatCard
          title="Completion Rate"
          value={`${analytics.completionRate}%`}
          icon={CheckCircle}
          trend="+5% vs last month"
          trendUp
        />
        <StatCard
          title="Avg per Meeting"
          value={Math.round(analytics.totalActionItems / analytics.totalMeetings || 0)}
          icon={Clock}
          trend="action items"
        />
        <StatCard
          title="Overdue Items"
          value={analytics.overdue}
          icon={AlertTriangle}
          trend={analytics.overdue > 0 ? "Need attention" : "All on track"}
          urgent={analytics.overdue > 0}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Monthly Trend */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-6">Monthly Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f9fafb'
                }} 
              />
              <Line type="monotone" dataKey="meetings" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="actionItems" stroke="#22c55e" strokeWidth={2} />
              <Line type="monotone" dataKey="completed" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Action Item Status */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-6">Action Item Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f9fafb'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Team Performance */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-6">Team Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={participantData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f9fafb'
                }} 
              />
              <Bar dataKey="actionItems" fill="#8b5cf6" />
              <Bar dataKey="completed" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Meeting Efficiency */}
        <div className="card p-6">
          <h3 className="text-h3 text-text mb-6">Meeting Insights</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div>
                <div className="text-text font-medium">Average Duration</div>
                <div className="text-textMuted text-sm">Per meeting</div>
              </div>
              <div className="text-2xl font-bold text-primary">
                {Math.round(meetings.reduce((acc, m) => acc + m.duration, 0) / meetings.length / 60 || 0)}m
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div>
                <div className="text-text font-medium">Most Productive Day</div>
                <div className="text-textMuted text-sm">This month</div>
              </div>
              <div className="text-2xl font-bold text-accent">
                Tuesday
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div>
                <div className="text-text font-medium">Decision Rate</div>
                <div className="text-textMuted text-sm">Decisions per meeting</div>
              </div>
              <div className="text-2xl font-bold text-warning">
                {(meetings.reduce((acc, m) => acc + m.decisions.length, 0) / meetings.length || 0).toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Leaderboard */}
      <div className="card p-6">
        <h3 className="text-h3 text-text mb-6">Team Accountability Leaderboard</h3>
        <div className="space-y-3">
          {participantData
            .sort((a, b) => b.onTime - a.onTime)
            .map((participant, index) => (
              <div key={participant.name} className="flex items-center justify-between p-4 bg-surface rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm text-primary font-medium">
                      #{index + 1}
                    </span>
                  </div>
                  <div>
                    <div className="text-text font-medium">{participant.name}</div>
                    <div className="text-textMuted text-sm">
                      {participant.completed}/{participant.actionItems} completed
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-text">{participant.onTime}%</span>
                  {participant.onTime >= 90 ? (
                    <TrendingUp className="w-5 h-5 text-accent" />
                  ) : participant.onTime >= 80 ? (
                    <Clock className="w-5 h-5 text-warning" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-error" />
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}