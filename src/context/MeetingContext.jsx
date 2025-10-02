import React, { createContext, useContext, useState, useEffect } from 'react'

const MeetingContext = createContext()

// Mock data for demonstration
const mockMeetings = [
  {
    id: '1',
    title: 'Weekly Team Standup',
    date: '2024-01-15T10:00:00Z',
    platform: 'zoom',
    duration: 1800, // 30 minutes
    participants: ['John Smith', 'Sarah Johnson', 'Mike Chen', 'Lisa Wilson'],
    processingStatus: 'complete',
    decisions: [
      {
        id: '1',
        text: 'We will move the product launch to February 15th',
        timestamp: '00:12:30',
        confidence: 0.95
      },
      {
        id: '2',
        text: 'Marketing budget approved for Q1 campaign',
        timestamp: '00:18:45',
        confidence: 0.88
      }
    ],
    actionItems: [
      {
        id: '1',
        title: 'Update product roadmap timeline',
        description: 'Revise all milestone dates to reflect the February 15th launch',
        assignee: 'John Smith',
        dueDate: '2024-01-20',
        status: 'pending',
        priority: 'high',
        confidence: 0.92
      },
      {
        id: '2',
        title: 'Prepare marketing campaign materials',
        description: 'Create assets for Q1 marketing push',
        assignee: 'Sarah Johnson',
        dueDate: '2024-01-25',
        status: 'in-progress',
        priority: 'medium',
        confidence: 0.85
      },
      {
        id: '3',
        title: 'Review technical requirements',
        description: 'Ensure all technical specs are finalized',
        assignee: 'Mike Chen',
        dueDate: '2024-01-18',
        status: 'pending',
        priority: 'high',
        confidence: 0.78
      }
    ]
  },
  {
    id: '2',
    title: 'Product Planning Session',
    date: '2024-01-12T14:00:00Z',
    platform: 'meet',
    duration: 3600, // 60 minutes
    participants: ['John Smith', 'Mike Chen', 'Alex Turner'],
    processingStatus: 'processing',
    decisions: [],
    actionItems: []
  }
]

const mockIntegrations = [
  { id: 'asana', name: 'Asana', connected: true, icon: '📋' },
  { id: 'linear', name: 'Linear', connected: false, icon: '🔗' },
  { id: 'notion', name: 'Notion', connected: true, icon: '📝' },
  { id: 'slack', name: 'Slack', connected: true, icon: '💬' },
  { id: 'trello', name: 'Trello', connected: false, icon: '📊' },
]

export function MeetingProvider({ children }) {
  const [meetings, setMeetings] = useState(mockMeetings)
  const [integrations, setIntegrations] = useState(mockIntegrations)
  const [isProcessing, setIsProcessing] = useState(false)

  // Simulate AI processing
  const processRecording = async (recordingData) => {
    setIsProcessing(true)
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Create new meeting with mock AI extraction
    const newMeeting = {
      id: Date.now().toString(),
      title: recordingData.title || 'Untitled Meeting',
      date: new Date().toISOString(),
      platform: 'upload',
      duration: 1800,
      participants: recordingData.participants || ['Current User'],
      processingStatus: 'complete',
      decisions: [
        {
          id: '1',
          text: 'Agreed to proceed with the proposed solution',
          timestamp: '00:05:30',
          confidence: 0.89
        }
      ],
      actionItems: [
        {
          id: '1',
          title: 'Follow up on discussion points',
          description: 'Review and document key takeaways from the meeting',
          assignee: 'Current User',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'pending',
          priority: 'medium',
          confidence: 0.82
        }
      ]
    }
    
    setMeetings(prev => [newMeeting, ...prev])
    setIsProcessing(false)
    
    return newMeeting
  }

  const updateActionItem = (meetingId, actionItemId, updates) => {
    setMeetings(prev => prev.map(meeting => {
      if (meeting.id === meetingId) {
        return {
          ...meeting,
          actionItems: meeting.actionItems.map(item =>
            item.id === actionItemId ? { ...item, ...updates } : item
          )
        }
      }
      return meeting
    }))
  }

  const toggleIntegration = (integrationId) => {
    setIntegrations(prev => prev.map(integration =>
      integration.id === integrationId
        ? { ...integration, connected: !integration.connected }
        : integration
    ))
  }

  const value = {
    meetings,
    integrations,
    isProcessing,
    processRecording,
    updateActionItem,
    toggleIntegration
  }

  return (
    <MeetingContext.Provider value={value}>
      {children}
    </MeetingContext.Provider>
  )
}

export function useMeeting() {
  const context = useContext(MeetingContext)
  if (!context) {
    throw new Error('useMeeting must be used within a MeetingProvider')
  }
  return context
}