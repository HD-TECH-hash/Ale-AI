
import React from 'react';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 ${className}`}>
    {children}
  </div>
);
