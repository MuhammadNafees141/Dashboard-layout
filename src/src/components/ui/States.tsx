import React from 'react';
import { AlertCircle, RefreshCw, Inbox } from 'lucide-react';
export const LoadingSkeleton = ({ className }: {className?: string;}) =>
<div
  className={`animate-pulse-slow bg-slate-200 dark:bg-slate-700 rounded-xl ${className}`} />;


export const ErrorState = ({
  message = 'Failed to load data',
  onRetry



}: {message?: string;onRetry?: () => void;}) =>
<div className="flex flex-col items-center justify-center p-8 text-center h-full w-full">
    <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-full mb-4">
      <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
    </div>
    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
      Something went wrong
    </h3>
    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 max-w-xs">
      {message}
    </p>
    {onRetry &&
  <button
    onClick={onRetry}
    className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors text-sm font-medium">
    
        <RefreshCw className="w-4 h-4" />
        Retry
      </button>
  }
  </div>;

export const EmptyState = ({
  title = 'No data found',
  description = 'Try adjusting your filters or search terms.'
}) =>
<div className="flex flex-col items-center justify-center p-12 text-center h-full w-full">
    <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full mb-4">
      <Inbox className="w-10 h-10 text-slate-400 dark:text-slate-500" />
    </div>
    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
      {title}
    </h3>
    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
      {description}
    </p>
  </div>;