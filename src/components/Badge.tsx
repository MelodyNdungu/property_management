import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant: 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant, className = '' }) => {
  const variantStyles = {
    success: 'bg-gradient-to-r from-success-100 to-success-200 text-success-800 border border-success-300',
    warning: 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border border-yellow-300',
    danger: 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border border-red-300',
    info: 'bg-gradient-to-r from-primary-100 to-primary-200 text-primary-800 border border-primary-300',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
