import React from 'react';
import { AlertTriangle, Compass, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

export function LoadingState({
  cards = 3,
  label = 'Loading workspace view...',
}: {
  cards?: number;
  label?: string;
}) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label={label}>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((idx) => (
          <Card key={idx} className="p-6 animate-pulse">
            <div className="h-3 w-24 rounded bg-[#232938]" />
            <div className="mt-4 h-7 w-16 rounded bg-[#272A31]" />
            <div className="mt-3 h-3 w-32 rounded bg-[#232938]" />
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: cards }).map((_, idx) => (
          <Card key={idx} className="p-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="h-5 w-44 rounded bg-[#272A31]" />
              <div className="h-4 w-20 rounded bg-[#232938]" />
            </div>
            <div className="mt-6 space-y-3">
              <div className="h-4 w-full rounded bg-[#232938]" />
              <div className="h-4 w-5/6 rounded bg-[#232938]" />
              <div className="h-32 w-full rounded-xl bg-[#0F121A] border border-[#232938]" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondaryAction,
  icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="p-10 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-6">
      <div className="w-12 h-12 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-[#00D4FF] mb-4">
        {icon ?? <Compass className="w-6 h-6" />}
      </div>
      <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">{title}</h3>
      <p className="mt-2 text-sm text-[#94A3B8] max-w-md leading-relaxed">{description}</p>
      {(actionLabel || secondaryLabel) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actionLabel && onAction && (
            <Button variant="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && onSecondaryAction && (
            <Button variant="secondary" onClick={onSecondaryAction}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

export function ErrorState({
  title = 'Unable to display this section right now',
  description = 'A simulated state error interrupted the view. You can retry loading the local mock workspace or restore sample data.',
  onRetry,
  onReset,
}: {
  title?: string;
  description?: string;
  onRetry: () => void;
  onReset?: () => void;
}) {
  return (
    <Card className="p-10 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-6 border-[#FFB4AB]/30">
      <div className="w-12 h-12 rounded-xl bg-[#93000A]/30 border border-[#FFB4AB]/30 flex items-center justify-center text-[#FFB4AB] mb-4">
        <AlertTriangle className="w-6 h-6" />
      </div>
      <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">{title}</h3>
      <p className="mt-2 text-sm text-[#94A3B8] max-w-md leading-relaxed">{description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" onClick={onRetry}>
          <RefreshCw className="w-4 h-4" />
          Retry View
        </Button>
        {onReset && (
          <Button variant="secondary" onClick={onReset}>
            Restore Sample Data
          </Button>
        )}
      </div>
    </Card>
  );
}
