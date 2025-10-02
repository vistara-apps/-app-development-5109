import React from 'react'

const variants = {
  primary: 'bg-primary hover:bg-primary-hover text-white shadow-glow',
  secondary: 'bg-transparent border border-border text-text hover:bg-surface-hover',
  ghost: 'bg-transparent text-text hover:bg-surface-hover',
  danger: 'bg-error hover:bg-red-600 text-white'
}

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-lg font-medium
        transition-all duration-150 touch-target focus-ring
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}