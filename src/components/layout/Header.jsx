import React from 'react'
import { Menu, Bell, User } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-border px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-md text-textMuted hover:text-text hover:bg-surfaceHover"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop title */}
      <div className="hidden lg:block">
        <h1 className="text-h2 text-text">Welcome back, {user?.name}</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-md text-textMuted hover:text-text hover:bg-surfaceHover">
          <Bell className="w-5 h-5" />
        </button>
        
        <div className="relative group">
          <button className="p-2 rounded-md text-textMuted hover:text-text hover:bg-surfaceHover">
            <User className="w-5 h-5" />
          </button>
          
          {/* Dropdown menu */}
          <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-md shadow-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
            <div className="p-3 border-b border-border">
              <div className="text-sm font-medium text-text">{user?.name}</div>
              <div className="text-xs text-textMuted">{user?.email}</div>
            </div>
            <button
              onClick={logout}
              className="w-full text-left px-3 py-2 text-sm text-textMuted hover:text-text hover:bg-surfaceHover"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}