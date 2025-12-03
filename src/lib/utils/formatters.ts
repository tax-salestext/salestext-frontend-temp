import { format, parseISO } from 'date-fns';
import { nb } from 'date-fns/locale';

// Format currency (NOK)
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format number with thousands separator
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('nb-NO').format(value);
}

// Format date to Norwegian format
export function formatDate(dateString: string, formatString: string = 'dd.MM.yyyy'): string {
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, formatString, { locale: nb });
  } catch (error) {
    return dateString;
  }
}

// Format datetime
export function formatDateTime(dateString: string): string {
  return formatDate(dateString, 'dd.MM.yyyy HH:mm');
}

// Get relative time (e.g., "2 dager siden")
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return 'nå nettopp';
  if (diffMinutes < 60) return `${diffMinutes} minutt${diffMinutes > 1 ? 'er' : ''} siden`;
  if (diffHours < 24) return `${diffHours} time${diffHours > 1 ? 'r' : ''} siden`;
  if (diffDays < 30) return `${diffDays} dag${diffDays > 1 ? 'er' : ''} siden`;
  
  return formatDate(dateString);
}

// Format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Validate Norwegian organization number
export function isValidOrgNumber(orgNumber: string): boolean {
  const cleaned = orgNumber.replace(/\s/g, '');
  if (!/^\d{9}$/.test(cleaned)) return false;
  
  // MOD11 validation
  const weights = [3, 2, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  
  for (let i = 0; i < 8; i++) {
    sum += parseInt(cleaned[i]) * weights[i];
  }
  
  const remainder = sum % 11;
  const checkDigit = remainder === 0 ? 0 : 11 - remainder;
  
  return checkDigit === parseInt(cleaned[8]);
}

// Validate Norwegian FNR (simplified)
export function isValidFnr(fnr: string): boolean {
  const cleaned = fnr.replace(/\s/g, '');
  return /^\d{11}$/.test(cleaned);
}
