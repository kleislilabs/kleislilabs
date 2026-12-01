import { format, parseISO, isValid } from 'date-fns';

export function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      throw new Error('Invalid date');
    }
    return format(date, 'MMMM d, yyyy');
  } catch (_error) {
    console.error('Error formatting date:', dateString, _error);
    return dateString;
  }
}

export function formatDateForSEO(dateString: string): string {
  try {
    // Date-only values (YYYY-MM-DD) are valid ISO 8601 as they are. Converting them
    // through toISOString() would shift the day for any non-UTC server time zone.
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }
    const date = parseISO(dateString);
    if (!isValid(date)) {
      throw new Error('Invalid date');
    }
    return date.toISOString();
  } catch (_error) {
    console.error('Error formatting date for SEO:', dateString, _error);
    return new Date().toISOString();
  }
}

export function getRelativeTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      throw new Error('Invalid date');
    }
    
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return 'just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 2592000) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else {
      return formatDate(dateString);
    }
  } catch (_error) {
    console.error('Error getting relative time:', dateString, _error);
    return 'unknown';
  }
}

export function sortByDate<T extends { date: string }>(items: T[]): T[] {
  return items.sort((a, b) => {
    try {
      const dateA = parseISO(a.date);
      const dateB = parseISO(b.date);
      
      if (!isValid(dateA) || !isValid(dateB)) {
        return 0;
      }
      
      return dateB.getTime() - dateA.getTime();
    } catch (_error) {
      console.error('Error sorting by date:', _error);
      return 0;
    }
  });
}
