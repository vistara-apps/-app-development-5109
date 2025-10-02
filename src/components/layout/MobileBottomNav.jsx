import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Calendar, 
  BarChart3, 
  Settings
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Meetings', href: '/meetings', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Integrations', href: '/integrations', icon: Settings },
]

export default function MobileBottomNav() {
  const location = useLocation()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border lg:hidden">
      <div className="flex">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`
                flex-1 flex flex-col items-center py-2 px-1 text-xs font-medium transition-colors
                ${isActive 
                  ? 'text-primary' 
                  : 'text-textMuted hover:text-text'
                }
              `}
            >
              <item.icon className="w-6 h-6 mb-1" />
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}