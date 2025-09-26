import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm card-hover ${className}`}>
      {children}
    </div>
  );
};

const CardHeader = ({ children }: CardProps) => {
  return (
    <div className="p-6 pb-0">
      {children}
    </div>
  );
};

const CardTitle = ({ children }: CardProps) => {
  return (
    <h3 className="text-lg font-semibold text-gray-900">
      {children}
    </h3>
  );
};

const CardContent = ({ children }: CardProps) => {
  return (
    <div className="p-6">
      {children}
    </div>
  );
};

export { Card, CardHeader, CardTitle, CardContent };