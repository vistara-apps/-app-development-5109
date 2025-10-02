import React from 'react'
import { Check, Plus, ExternalLink } from 'lucide-react'

const integrationDetails = {
  asana: {
    description: 'Sync action items to Asana tasks with assignees and due dates',
    features: ['Auto-create tasks', 'Bidirectional sync', 'Custom fields']
  },
  linear: {
    description: 'Create Linear issues from meeting action items',
    features: ['Issue creation', 'Status sync', 'Priority mapping']
  },
  notion: {
    description: 'Add action items to Notion databases',
    features: ['Database entries', 'Rich formatting', 'Template support']
  },
  slack: {
    description: 'Send reminders and notifications via Slack',
    features: ['DM reminders', 'Channel updates', 'Daily digests']
  },
  trello: {
    description: 'Create Trello cards from action items',
    features: ['Card creation', 'Board sync', 'Due date mapping']
  }
}

export default function IntegrationCard({ integration, onToggle }) {
  const details = integrationDetails[integration.id] || {}

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{integration.icon}</span>
          <div>
            <h3 className="font-semibold text-white">{integration.name}</h3>
            <p className="text-sm text-text-muted">{details.description}</p>
          </div>
        </div>
        {integration.connected && (
          <Check className="h-5 w-5 text-success flex-shrink-0" />
        )}
      </div>

      {details.features && (
        <div className="mb-4">
          <ul className="text-xs text-text-muted space-y-1">
            {details.features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-2">
                <span className="w-1 h-1 bg-text-muted rounded-full"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center space-x-2">
        <button
          onClick={onToggle}
          className={`flex-1 btn-${integration.connected ? 'secondary' : 'primary'}`}
        >
          {integration.connected ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Connected
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 mr-2" />
              Connect
            </>
          )}
        </button>
        
        {integration.connected && (
          <button className="p-2 text-text-muted hover:text-white transition-colors">
            <ExternalLink className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}