import React from 'react'
import { useMeeting } from '../context/MeetingContext'
import IntegrationCard from '../components/IntegrationCard'
import { Settings, Zap } from 'lucide-react'

export default function Integrations() {
  const { integrations, toggleIntegration } = useMeeting()

  const connectedCount = integrations.filter(i => i.connected).length

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Integrations</h1>
        <p className="text-text-muted">
          Connect your workflow tools to automatically sync action items and stay organized
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Connected Tools</p>
              <p className="text-2xl font-semibold text-white">{connectedCount}</p>
            </div>
            <Zap className="h-8 w-8 text-accent" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Available</p>
              <p className="text-2xl font-semibold text-white">{integrations.length}</p>
            </div>
            <Settings className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Auto-Sync</p>
              <p className="text-2xl font-semibold text-white">On</p>
            </div>
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Integration categories */}
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-white mb-4">Project Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations
              .filter(integration => ['asana', 'linear', 'trello'].includes(integration.id))
              .map((integration) => (
                <IntegrationCard
                  key={integration.id}
                  integration={integration}
                  onToggle={() => toggleIntegration(integration.id)}
                />
              ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-4">Communication</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations
              .filter(integration => ['slack'].includes(integration.id))
              .map((integration) => (
                <IntegrationCard
                  key={integration.id}
                  integration={integration}
                  onToggle={() => toggleIntegration(integration.id)}
                />
              ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-4">Documentation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations
              .filter(integration => ['notion'].includes(integration.id))
              .map((integration) => (
                <IntegrationCard
                  key={integration.id}
                  integration={integration}
                  onToggle={() => toggleIntegration(integration.id)}
                />
              ))}
          </div>
        </section>
      </div>

      {/* Benefits section */}
      <div className="mt-12 card p-8">
        <h3 className="text-lg font-semibold text-white mb-4">🚀 Benefits of Connecting Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-medium text-white mb-2">Automatic Sync</h4>
            <p className="text-text-muted">
              Action items are automatically created in your connected tools within seconds of meeting processing.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Bidirectional Updates</h4>
            <p className="text-text-muted">
              Status changes in your tools are reflected back in MeetingMint for complete visibility.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">No Context Switching</h4>
            <p className="text-text-muted">
              Work where you're most productive while maintaining accountability across your workflow.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Smart Reminders</h4>
            <p className="text-text-muted">
              Get notifications in Slack or email before deadlines to ensure nothing falls through the cracks.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}