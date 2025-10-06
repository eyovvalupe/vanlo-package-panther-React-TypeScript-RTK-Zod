// Utility functions for common notification patterns
// These can be used as standalone functions if you prefer not to use hooks

export const notificationMessages = {
  // Auth related
  emailVerified: 'Email verified successfully!',
  emailVerificationSent: 'Verification email sent. Check your inbox.',
  passwordResetSent: "We've sent a password reset link to your email. Check your inbox (and spam folder if you don't see it)",
  passwordChanged: 'Password changed successfully!',
  loginSuccess: 'Welcome back!',
  logoutSuccess: 'You have been logged out.',
  
  // Profile related
  profileUpdated: 'Profile has been updated!',
  emailUpdated: 'Email updated successfully!',
  emailAlreadyExists: 'Email already exists. Please use a different email address.',
  
  // General
  saveSuccess: 'Changes saved successfully!',
  deleteSuccess: 'Item deleted successfully!',
  copySuccess: 'Copied to clipboard!',
  
  // Errors
  genericError: 'Something went wrong. Please try again.',
  networkError: 'Network error. Please check your connection.',
  sessionExpired: 'Your session has expired. Please log in again.',
  
  // Warnings
  unsavedChanges: 'You have unsaved changes. Are you sure you want to leave?',
  sessionExpiring: 'Your session will expire in 5 minutes. Please save your work.',
} as const;

export const notificationTitles = {
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
  info: 'Information',
  profileUpdated: 'Profile Updated',
  emailUpdated: 'Email Updated',
  passwordReset: 'Password Reset',
  sessionWarning: 'Session Warning',
} as const;
