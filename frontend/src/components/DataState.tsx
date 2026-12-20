import type { ReactNode } from 'react';
import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export interface DataStateProps {
  variant: 'loading' | 'error' | 'empty';
  title?: string;
  description?: string;
  onRetry?: () => void;
  action?: ReactNode;
  className?: string;
}

const DEFAULT_TITLES: Record<DataStateProps['variant'], string> = {
  loading: 'Loading records…',
  error: 'Something went wrong',
  empty: 'No records found',
};

/**
 * Standardized loading, error, and empty state panel for ERP tables and pages.
 */
export function DataState({
  variant,
  title,
  description,
  onRetry,
  action,
  className = '',
}: DataStateProps): JSX.Element {
  const heading = title ?? DEFAULT_TITLES[variant];

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-12 text-center ${className}`}
    >
      {variant === 'loading' && (
        <Loader2 className="mb-3 h-8 w-8 animate-spin text-slate-500" aria-hidden="true" />
      )}
      {variant === 'error' && (
        <AlertCircle className="mb-3 h-8 w-8 text-rose-600" aria-hidden="true" />
      )}
      {variant === 'empty' && (
        <Inbox className="mb-3 h-8 w-8 text-slate-400" aria-hidden="true" />
      )}

      <h3 className="text-sm font-semibold text-slate-900">{heading}</h3>
      {description && <p className="mt-1 max-w-md text-xs text-slate-500">{description}</p>}

      {variant === 'error' && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}

      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default DataState;
