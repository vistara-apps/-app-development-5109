import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, trend, trendUp, urgent = false }) {
  return (
    <div className={`card p-4 sm:p-6 ${urgent ? 'border-error' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-textMuted text-sm font-medium">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${urgent ? 'text-error' : 'text-text'}`}>
            {value}
          </p>
          {trend && (
            <div className="flex items-center mt-2 text-xs">
              {trendUp !== undefined && (
                trendUp ? (
                  <TrendingUp className="w-3 h-3 text-accent mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-error mr-1" />
                )
              )}
              <span className={`
                ${trendUp === true ? 'text-accent' : 
                  trendUp === false ? 'text-error' : 'text-textMuted'}
              `}>
                {trend}
              </span>
            </div>
          )}
        </div>
        
        {Icon && (
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${urgent ? 'bg-error/20' : 'bg-primary/20'}`}>
            <Icon className={`w-5 h-5 ${urgent ? 'text-error' : 'text-primary'}`} />
          </div>
        )}
      </div>
    </div>
  )
}