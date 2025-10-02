export const mockUsers = [
  {
    id: 'user-1',
    email: 'john@acme.com',
    name: 'John Doe',
    role: 'owner',
    avatar: '/api/placeholder/32/32'
  },
  {
    id: 'user-2',
    email: 'sarah@acme.com',
    name: 'Sarah Chen',
    role: 'member',
    avatar: '/api/placeholder/32/32'
  },
  {
    id: 'user-3',
    email: 'mike@acme.com',
    name: 'Mike Johnson',
    role: 'member',
    avatar: '/api/placeholder/32/32'
  }
]

export const mockMeetings = [
  {
    id: 'meeting-1',
    title: 'Product Planning Q1 Review',
    date: new Date('2024-01-15T10:00:00Z'),
    platform: 'zoom',
    duration: 3600,
    participants: ['John Doe', 'Sarah Chen', 'Mike Johnson'],
    processingStatus: 'complete',
    recordingUrl: 'https://example.com/recording1.mp4',
    transcriptText: 'Let\'s discuss the Q1 roadmap. Sarah, can you take the lead on the user research project? We need this completed by February 15th. Also, Mike, please follow up with the design team about the new component library.',
    decisions: [
      {
        id: 'decision-1',
        text: 'Decided to prioritize user research for Q1',
        timestamp: '00:05:30',
        context: 'After discussing multiple priorities, team agreed user research is critical for upcoming product decisions.',
        confidence: 0.9
      },
      {
        id: 'decision-2',
        text: 'Component library design to be finalized by end of January',
        timestamp: '00:12:45',
        context: 'Design team needs clear deadline to align with development timeline.',
        confidence: 0.8
      }
    ],
    actionItems: [
      {
        id: 'action-1',
        title: 'Lead user research project',
        description: 'Conduct user interviews and analysis for Q1 product decisions',
        assigneeId: 'user-2',
        assigneeName: 'Sarah Chen',
        dueDate: new Date('2024-02-15'),
        status: 'in-progress',
        priority: 'high',
        timestamp: '00:07:15',
        confidence: 0.95,
        syncedToTools: [{ type: 'asana', externalId: 'task-123' }]
      },
      {
        id: 'action-2',
        title: 'Follow up with design team on component library',
        description: 'Coordinate with design team to finalize component library specifications',
        assigneeId: 'user-3',
        assigneeName: 'Mike Johnson',
        dueDate: new Date('2024-01-25'),
        status: 'pending',
        priority: 'medium',
        timestamp: '00:13:20',
        confidence: 0.87,
        syncedToTools: []
      }
    ]
  },
  {
    id: 'meeting-2',
    title: 'Weekly Team Standup',
    date: new Date('2024-01-12T09:00:00Z'),
    platform: 'meet',
    duration: 1800,
    participants: ['John Doe', 'Sarah Chen'],
    processingStatus: 'complete',
    recordingUrl: 'https://example.com/recording2.mp4',
    transcriptText: 'Quick standup today. Sarah, how\'s the user research going? John mentioned we should schedule a design review next week.',
    decisions: [
      {
        id: 'decision-3',
        text: 'Schedule design review for next week',
        timestamp: '00:08:20',
        context: 'Team needs to review current design progress before moving forward.',
        confidence: 0.75
      }
    ],
    actionItems: [
      {
        id: 'action-3',
        title: 'Schedule design review meeting',
        description: 'Set up design review session for next week with all stakeholders',
        assigneeId: 'user-1',
        assigneeName: 'John Doe',
        dueDate: new Date('2024-01-19'),
        status: 'complete',
        priority: 'low',
        timestamp: '00:08:45',
        confidence: 0.82,
        syncedToTools: [{ type: 'notion', externalId: 'page-456' }]
      }
    ]
  },
  {
    id: 'meeting-3',
    title: 'Client Feedback Session',
    date: new Date('2024-01-10T14:00:00Z'),
    platform: 'teams',
    duration: 2700,
    participants: ['John Doe', 'Mike Johnson', 'Client Representative'],
    processingStatus: 'processing',
    recordingUrl: 'https://example.com/recording3.mp4',
    transcriptText: '',
    decisions: [],
    actionItems: []
  }
]

export const mockIntegrations = [
  {
    type: 'asana',
    name: 'Asana',
    description: 'Project management and task tracking',
    isConnected: true,
    icon: '📋',
    setupDate: new Date('2024-01-01'),
    lastSync: new Date('2024-01-15T08:30:00Z')
  },
  {
    type: 'linear',
    name: 'Linear',
    description: 'Issue tracking for engineering teams',
    isConnected: false,
    icon: '📐',
    setupDate: null,
    lastSync: null
  },
  {
    type: 'notion',
    name: 'Notion',
    description: 'All-in-one workspace for notes and docs',
    isConnected: true,
    icon: '📝',
    setupDate: new Date('2024-01-05'),
    lastSync: new Date('2024-01-14T16:20:00Z')
  },
  {
    type: 'slack',
    name: 'Slack',
    description: 'Team communication and notifications',
    isConnected: true,
    icon: '💬',
    setupDate: new Date('2023-12-15'),
    lastSync: new Date('2024-01-15T09:00:00Z')
  },
  {
    type: 'trello',
    name: 'Trello',
    description: 'Visual project management with boards',
    isConnected: false,
    icon: '📌',
    setupDate: null,
    lastSync: null
  }
]