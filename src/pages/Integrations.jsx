import React from 'react'
import { CheckCircle, X, ExternalLink, RefreshCw } from 'lucide-react'
import { useData } from '../contexts/DataContext'

const availableIntegrations = [
  {
    type: 'asana',
    name: 'Asana',
    description: 'Sync action items to your Asana projects and tasks',
    logo: '🎯',
    category: 'Project Management'
  },
  {
    type: 'linear',
    name: 'Linear',
    description: 'Create issues directly from meeting action items',
    logo: '📐',
    category: 'Project Management'
  },
  {
    type: 'notion',
    name: 'Notion',
    description: 'Add action items to your Notion workspace databases',
    logo: '📝',
    category: 'Documentation'
  },
  {
    type: 'slack',
    name: 'Slack',
    description: 'Send reminders and updates to your team channels',
    logo: '💬',
    category: 'Communication'
  },
  {
    type: 'trello',
    name: 'Trello',
    description: 'Create cards from action items in your Trello boards',
    logo: '📋',
    category: 'Project Management'
  },
  {
    type: 'monday',
    name: 'Monday.com',
    description: 'Sync tasks to your Monday.com workspaces',
    logo: '📊',
    category: 'Project Management'
  }
]

export default function Integrations() {
  const { integrations, toggleIntegration } = useData()

  const getIntegrationStatus = (type) => {
    return integrations.find(integration => integration.type === type)
  }

  const formatLastSync = (dateString) => {
    if (!dateString) return 'Never'
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const groupedIntegrations = availableIntegrations.reduce((acc, integration) => {
    const category = integration.category
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(integration)
    return acc
  }, {})

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-text">Integrations</h1>
        <p className="text-textMuted mt-1">Connect MeetingMint with your favorite productivity tools</p>
      </div>

      {/* Connected Integrations Summary */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-h2 text-text">Connected Services</h2>
          <span className="text-textMuted">
            {integrations.filter(i => i.connected).length} of {integrations.length} connected
          </span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {integrations.map(integration => {
            const details = availableIntegrations.find(ai => ai.type === integration.type)
            return (
              <div
                key={integration.type}
                className={`
                  p-3 rounded-lg text-center transition-colors
                  ${integration.connected 
                    ? 'bg-accent/10 border border-accent/20' 
                    : 'bg-surface border border-border'
                  }
                `}
              >
                <div className="text-2xl mb-1">{details?.logo}</div>
                <div className="text-xs text-textMuted">{details?.name}</div>
                {integration.connected && (
                  <CheckCircle className="w-4 h-4 text-accent mx-auto mt-1" />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Integration Categories */}
      {Object.entries(groupedIntegrations).map(([category, integrations]) => (
        <div key={category} className="space-y-4">
          <h2 className="text-h2 text-text">{category}</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {integrations.map(integration => {
              const status = getIntegrationStatus(integration.type)
              const isConnected = status?.connected || false
              
              return (
                <div key={integration.type} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{integration.logo}</div>
                      <div>
                        <h3 className="text-h3 text-text">{integration.name}</h3>
                        <p className="text-textMuted text-sm mt-1">{integration.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {isConnected ? (
                        <CheckCircle className="w-5 h-5 text-accent" />
                      ) : (
                        <X className="w-5 h-5 text-textMuted" />
                      )}
                    </div>
                  </div>
                  
                  {isConnected && (
                    <div className="mb-4 p-3 bg-surface rounded-lg">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-textMuted">Last sync:</span>
                        <span className="text-text">{formatLastSync(status.lastSync)}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleIntegration(integration.type)}
                      className={`
                        flex-1 btn-base
                        ${isConnected 
                          ? 'bg-error text-white hover:bg-red-600' 
                          : 'btn-primary'
                        }
                      `}
                    >
                      {isConnected ? 'Disconnect' : 'Connect'}
                    </button>
                    
                    {isConnected && (
                      <button className="btn-secondary p-2">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                    
                    <button className="btn-ghost p-2">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {/* Help Section */}
      <div className="card p-6">
        <h3 className="text-h3 text-text mb-4">Need Help?</h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="text-text font-medium mb-2">Setting up integrations</h4>
            <p className="text-textMuted">
              Each integration requires different permissions. Click "Connect" to start the OAuth flow 
              and authorize MeetingMint to access your accounts.
            </p>
          </div>
          <div>
            <h4 className="text-text font-medium mb-2">Sync behavior</h4>
            <p className="text-textMuted">
              Action items are automatically synced when meetings are processed. 
              Updates in connected tools are reflected back in MeetingMint within 5 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}