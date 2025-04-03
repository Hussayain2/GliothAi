/**
 * Utility functions for the server
 */

/**
 * Generate initials from a name
 * @param name The full name
 * @returns 1-2 character initials
 */
export function generateInitials(name: string): string {
  if (!name) return '?';
  
  const parts = name.trim().split(/\s+/);
  
  if (parts.length === 1) {
    // Single name, return first letter
    return parts[0].charAt(0).toUpperCase();
  } else {
    // Multiple names, return first letter of first and last name
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
}

/**
 * Get a random color from the palette
 * @returns CSS color variable name
 */
export function getRandomColor(): string {
  const colors = [
    'blue-100', 'blue-200', 'green-100', 'green-200', 
    'red-100', 'red-200', 'yellow-100', 'yellow-200', 
    'purple-100', 'purple-200', 'primary-100', 'primary-200'
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Format a timestamp for log messages
 * @returns Formatted timestamp string
 */
export function getTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Safely parse JSON with error handling
 * @param jsonString The JSON string to parse
 * @param defaultValue Default value if parsing fails
 * @returns Parsed object or default value
 */
export function safeJsonParse(jsonString: string, defaultValue: any = {}): any {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error parsing JSON:', error);
    return defaultValue;
  }
}

/**
 * Truncate a string to a maximum length with ellipsis
 * @param str The string to truncate
 * @param maxLength Maximum length
 * @returns Truncated string
 */
export function truncateString(str: string, maxLength: number): string {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength) + '...';
}