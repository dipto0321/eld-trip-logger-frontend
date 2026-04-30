/**
 * ELD Trip Planner - Color Palette & Status Codes
 * Centralized color definitions for consistent styling across the app
 */

export const colors = {
  // Primary Colors
  primary: {
    blue: '#2158C1',
    lightBlue: '#2196F3',
  },

  // Status Colors
  status: {
    driving: '#2196F3', // Blue - Map route line, Driving status
    onDuty: '#FF9800', // Orange - Breaks, On-duty status
    sleeperBerth: '#9C27B0', // Purple - Fuel stops, Sleeper berth entries
    offDuty: '#757575', // Grey - Background, Off-duty status
  },

  // Semantic Colors
  semantic: {
    success: '#4CAF50', // Green - Dropoff markers, Positive values
    warning: '#FF9800', // Orange - Warnings
    error: '#F44336', // Red - Errors
    info: '#2196F3', // Blue - Info
  },

  // Background & Layout
  layout: {
    background: '#F8F9FA', // Main app background
    card: '#FFFFFF', // Content containers
    border: '#E0E0E0', // Dividers and input borders
  },

  // Text Colors
  text: {
    primary: '#212121', // Primary text
    secondary: '#757575', // Secondary text
    muted: '#9E9E9E', // Muted text
    light: '#FFFFFF', // Light/white text
  },
}

/**
 * Helper function to get status color by type
 * @param {string} statusType - One of: 'driving', 'onDuty', 'sleeperBerth', 'offDuty'
 * @returns {string} Hex color code
 */
export function getStatusColor(statusType) {
  return colors.status[statusType] || colors.text.secondary
}

/**
 * Helper function to get status label with color
 * Useful for logs and status displays
 */
export function getStatusInfo(statusType) {
  const statusMap = {
    driving: { label: 'Driving', color: colors.status.driving },
    onDuty: { label: 'On Duty', color: colors.status.onDuty },
    sleeperBerth: { label: 'Sleeper Berth', color: colors.status.sleeperBerth },
    offDuty: { label: 'Off Duty', color: colors.status.offDuty },
  }
  return (
    statusMap[statusType] || { label: 'Unknown', color: colors.text.secondary }
  )
}
