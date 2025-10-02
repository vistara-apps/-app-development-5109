import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data
const mockMeetings = [
  {
    id: 'm1',
    title: 'Product Planning Q1 2024',
    date: '2024-01-15T10:00:00Z',
    platform: 'zoom',
    duration: 3600,
    participants: ['John Doe', 'Sarah Wilson', 'Mike Chen', 'Alex Johnson'],
    processingStatus: 'complete',
    decisions: [
      {
        id: 'd1',
        text: 'Launch new dashboard feature by Feb 15th',
        timestamp: 1200,
        context: 'After reviewing user feedback, we decided to prioritize the dashboard redesign',
        confidence: 0.95
      }
    ],
    actionItems: [
      {
        id: 'a1',
        title: 'Create wireframes for new dashboard',
        description: 'Design initial wireframes based on user research findings',
        assignee: 'Sarah Wilson',
        dueDate: '2024-01-22T23:59:59Z',
        status: 'in-progress',
        priority: 'high',
        confidence: 0.92
      },
      {
        id: 'a2',
        title: 'Set up user testing sessions',
        description: 'Schedule 5 user testing sessions for the new design',
        assignee: 'John Doe',
        dueDate: '2024-01-20T23:59:59Z',
        status: 'pending',
        priority: 'medium',
        confidence: 0.88
      }
    ]
  },
  {
    id: 'm2',
    title: 'Weekly Team Sync',
    date: '2024-01-12T15:00:00Z',
    platform: 'meet',
    duration: 1800,
    participants: ['John Doe', 'Sarah Wilson', 'Mike Chen'],
    processingStatus: 'processing',
    decisions: [],
    actionItems: []
  },
  {
    id: 'm3',
    title: 'Client Presentation Review',
    date: '2024-01-10T14:00:00Z',
    platform: 'teams',
    duration: 2700,
    participants: ['Alex Johnson', 'Mike Chen', 'Client Name'],
    processingStatus: 'complete',
    decisions: [
      {
        id: 'd3',
        text: 'Proceed with proposed timeline',
        timestamp: 800,
        context: 'Client approved the project timeline and milestones',
        confidence: 0.98
      }
    ],
    actionItems: [
      {
        id: 'a3',
        title: 'Send contract for signature',
        description: 'Prepare and send the updated contract with agreed terms',
        assignee: 'Alex Johnson',
        dueDate: '2024-01-15T23:59:59Z',
        status: 'complete',
        priority: 'high',
        confidence: 0.95
      }
    ]
  }
]

const mockIntegrations = [
  { type: 'asana', connected: true, lastSync: '2024-01-15T10:30:00Z' },
  { type: 'linear', connected: false, lastSync: null },
  { type: 'notion', connected: true, lastSync: '2024-01-14T16:20:00Z' },
  { type: 'slack', connected: true, lastSync: '2024-01-15T09:15:00Z' },
]

export function DataProvider({ children }) {
  const [meetings, setMeetings] = useState(mockMeetings)
  const [integrations, setIntegrations] = useState(mockIntegrations)
  const [isProcessing, setIsProcessing] = useState(false)

  // Simulate AI processing for uploaded meetings
  const processMeeting = async (meetingData) => {
    setIsProcessing(true)
    
    // Simulate upload and processing time
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Create new meeting with AI-extracted data
    const newMeeting = {
      id: `m${Date.now()}`,
      ...meetingData,
      processingStatus: 'processing',
      decisions: [],
      actionItems: []
    }
    
    setMeetings(prev => [newMeeting, ...prev])
    
    // Simulate AI extraction after processing
    setTimeout(() => {
      setMeetings(prev => prev.map(meeting => 
        meeting.id === newMeeting.id 
          ? {
              ...meeting,
              processingStatus: 'complete',
              decisions: [
                {
                  id: `d${Date.now()}`,
                  text: 'Extracted sample decision from AI analysis',
                  timestamp: 600,
                  context: 'AI detected this as a key decision point',
                  confidence: 0.87
                }
              ],
              actionItems: [
                {
                  id: `a${Date.now()}`,
                  title: 'Follow up on discussed items',
                  description: 'AI-extracted action item from meeting content',
                  assignee: meetingData.participants[0] || 'Unknown',
                  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                  status: 'pending',
                  priority: 'medium',
                  confidence: 0.82
                }
              ]
            }
          : meeting
      ))
    }, 5000)
    
    setIsProcessing(false)
    return newMeeting
  }

  const updateActionItem = (meetingId, actionItemId, updates) => {
    setMeetings(prev => prev.map(meeting => 
      meeting.id === meetingId 
        ? {
            ...meeting,
            actionItems: meeting.actionItems.map(item =>
              item.id === actionItemId ? { ...item, ...updates } : item
            )
          }
        : meeting
    ))
  }

  const toggleIntegration = (type) => {
    setIntegrations(prev => prev.map(integration =>
      integration.type === type
        ? {
            ...integration,
            connected: !integration.connected,
            lastSync: integration.connected ? null : new Date().toISOString()
          }
        : integration
    ))
  }

  // Analytics calculations
  const analytics = {
    totalMeetings: meetings.length,
    totalActionItems: meetings.reduce((acc, meeting) => acc + meeting.actionItems.length, 0),
    completedActionItems: meetings.reduce((acc, meeting) => 
      acc + meeting.actionItems.filter(item => item.status === 'complete').length, 0
    ),
    overdue: meetings.reduce((acc, meeting) => 
      acc + meeting.actionItems.filter(item => 
        item.status !== 'complete' && new Date(item.dueDate) < new Date()
      ).length, 0
    ),
    get completionRate() {
      return this.totalActionItems > 0 ? Math.round((this.completedActionItems / this.totalActionItems) * 100) : 0
    }
  }

  const value = {
    meetings,
    integrations,
    analytics,
    isProcessing,
    processMeeting,
    updateActionItem,
    toggleIntegration
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}