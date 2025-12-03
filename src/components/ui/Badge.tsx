import React from 'react';
import { clsx } from 'clsx';
import { CaseStatus } from '@/lib/types/case';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ 
  children, 
  variant = 'default',
  size = 'md',
  className 
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-medium rounded-full';
  
  const variantStyles = {
    default: 'bg-gray-100 text-gray-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}>
      {children}
    </span>
  );
}

// Status badge specifically for case statuses
interface StatusBadgeProps {
  status: CaseStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig: Record<CaseStatus, { label: string; variant: BadgeProps['variant'] }> = {
    draft: { label: 'Utkast', variant: 'default' },
    pending_documents: { label: 'Venter dokumenter', variant: 'warning' },
    documents_uploaded: { label: 'Dokumenter lastet opp', variant: 'info' },
    analyzing: { label: 'Analyserer', variant: 'info' },
    analysis_complete: { label: 'Analyse fullført', variant: 'success' },
    pending_consent: { label: 'Venter samtykke', variant: 'warning' },
    consent_granted: { label: 'Samtykke gitt', variant: 'success' },
    fetching_tax_data: { label: 'Henter skattedata', variant: 'info' },
    tax_data_received: { label: 'Skattedata mottatt', variant: 'success' },
    review_ready: { label: 'Klar for gjennomgang', variant: 'info' },
    approved: { label: 'Godkjent', variant: 'success' },
    rejected: { label: 'Avvist', variant: 'error' },
    submitted_to_skatteetaten: { label: 'Sendt til Skatteetaten', variant: 'info' },
    completed: { label: 'Fullført', variant: 'success' },
  };

  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
