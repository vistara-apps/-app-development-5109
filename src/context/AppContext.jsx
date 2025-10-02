import React, { createContext, useContext, useReducer } from 'react'
import { mockMeetings, mockUsers, mockIntegrations } from '../data/mockData'

const AppContext = createContext()

const initialState = {
  meetings: mockMeetings,
  users: mockUsers,
  integrations: mockIntegrations,
  currentUser: mockUsers[0],
  workspace: {
    id: 'ws-1',
    name: 'Acme Corp',
    subscriptionTier: 'pro'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_MEETING':
      return {
        ...state,
        meetings: state.meetings.map(meeting =>
          meeting.id === action.payload.id ? { ...meeting, ...action.payload } : meeting
        )
      }
    case 'UPDATE_ACTION_ITEM':
      return {
        ...state,
        meetings: state.meetings.map(meeting => ({
          ...meeting,
          actionItems: meeting.actionItems?.map(item =>
            item.id === action.payload.id ? { ...item, ...action.payload } : item
          )
        }))
      }
    case 'ADD_MEETING':
      return {
        ...state,
        meetings: [action.payload, ...state.meetings]
      }
    case 'UPDATE_INTEGRATION':
      return {
        ...state,
        integrations: state.integrations.map(integration =>
          integration.type === action.payload.type ? { ...integration, ...action.payload } : integration
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}