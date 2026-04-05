import { format, parseISO } from 'date-fns';

export const formatCurrency = (value, currency = 'USD') => {
  if (!value) return "N/A";
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  try {
    return format(parseISO(dateString), 'MMM d, yyyy');
  } catch(e) {
    return "N/A";
  }
};

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'applied': return 'var(--color-info)';
    case 'interviewing': return 'var(--color-warning)';
    case 'offer': return 'var(--color-success)';
    case 'rejected': return 'var(--color-danger)';
    default: return 'var(--color-text-muted)';
  }
};

export const generateId = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

/**
 * Generates a human-readable smart ID.
 * Format: XX-YYY-N  (e.g. TM-CLD-10, GG-SWE-3)
 * XX  = first 2 letters of each word in company name (e.g. "Tech Mahindra" → "TM")
 * YYY = first letter of each word in job role, max 3 chars (e.g. "Cloud Architect" → "CA")
 * N   = sequential count (1-based)
 */
export const generateSmartId = (company = '', role = '', count = 1) => {
  const companyPart = (company || 'XX')
    .split(/\s+/)
    .map(w => w[0] || '')
    .join('')
    .toUpperCase()
    .slice(0, 3);

  const rolePart = (role || 'JOB')
    .split(/\s+/)
    .map(w => w[0] || '')
    .join('')
    .toUpperCase()
    .slice(0, 3);

  return `${companyPart}-${rolePart}-${count}`;
};
