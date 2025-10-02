import React, { useState } from 'react'
import { Check, ExternalLink, Settings, Trash2, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'

export default function Integrations() {
  const { state, dispatch } = useApp()
  const [connectingTo, setConnectingTo] = useState(null)

  const handleConnect = async (integrationType) => {
    setConnectingTo(integrationType)
    
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    dispatch({
      type: 'UPDATE_INTEGRATION',
      payload: {
        type: integrationType,
        isConnected: true,
        setupDate: new Date(),
        lastSync: new Date()
      }
    })
    
    setConnectingTo(null)
  }

  const handleDisconnect = (integrationType) => {
    dispatch({
      type: 'UPDATE_INTEGRATION',
      payload: {
        type: integrationType,
        isConnected: false,
        setupDate: null,
        lastSync: null
      }
    })
  }

  const connectedIntegrations = state.integrations.filter(i => i.isConnected)
  const availableIntegrations = state.integrations.filter(i => !i.isConnected)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text">Integrations</h1>
        <p className="text-text-muted mt-2">
          Connect your workflow tools to automatically sync action items and stay organized.
        </p>
      </div>

      {/* Connected Integrations */}
      {connectedIntegrations.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text">Connected</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {connectedIntegrations.map((integration) => (
              <div
                key={integration.type}
                className="bg-surface rounded-2xl border border-border p-6 shadow-card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">{integration.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text">{integration.name}</h3>
                      <p className="text-sm text-text-muted">{integration.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 text-success rounded-lg text-sm">
                    <Check className="w-4 h-4" />
                    <span>Connected</span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Connected on</span>
                    <span className="text-text">
                      {format(new Date(integration.setupDate), 'MMM d, yyyy')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Last sync</span>
                    <span className="text-text">
                      {format(new Date(integration.lastSync), 'MMM d, h:mm a')}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" className="flex-1">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync Now
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDisconnect(integration.type)}
                    className="text-error hover:text-error hover:bg-error/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Integrations */}
      {availableIntegrations.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text">Available Integrations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableIntegrations.map((integration) => (
              <div
                key={integration.type}
                className="bg-surface rounded-2xl border border-border p-6 shadow-card hover:shadow-float transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">{integration.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text">{integration.name}</h3>
                  </div>
                </div>

                <p className="text-text-muted text-sm mb-6">{integration.description}</p>

                <Button
                  onClick={() => handleConnect(integration.type)}
                  disabled={connectingTo === integration.type}
                  className="w-full"
                >
                  {connectingTo === integration.type ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Connect
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Integration Benefits */}
      <div className="bg-surface rounded-2xl border border-border p-8 shadow-card">
        <h3 className="text-xl font-semibold text-text mb-4">Why Connect Your Tools?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Check className="w-4 h-4 text-primary" />
            </div>
            <h4 className="font-medium text-text">Seamless Workflow</h4>
            <p className="text-text-muted text-sm">
              Action items automatically appear in your existing project management tools.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-4 h-4 text-accent" />
            </div>
            <h4 className="font-medium text-text">Real-time Sync</h4>
            <p className="text-text-muted text-sm">
              Updates in your tools are reflected back in MeetingMint automatically.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
              <Settings className="w-4 h-4 text-warning" />
            </div>
            <h4 className="font-medium text-text">Custom Mapping</h4>
            <p className="text-text-muted text-sm">
              Configure how action items map to your specific projects and workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}