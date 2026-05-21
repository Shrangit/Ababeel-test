// utils/permissions.js

/**
 * Check if user has permission for a specific action
 * @param {string} permission - The permission to check (e.g., 'Add City', 'View Properties')
 * @param {Object} user - The user object from localStorage
 * @returns {boolean} - Returns true if user has permission
 */
export const hasPermission = (permission, user = null) => {
  // If no user provided, try to get from localStorage
  if (!user) {
    try {
      const loginUser = JSON.parse(localStorage.getItem('loginUser'));
      user = loginUser;
    } catch (error) {
      console.error('Error getting user from localStorage:', error);
      return false;
    }
  }

  // If still no user, return false
  if (!user) return false;

  // ROOT users have all permissions
  if (user.role === 'ROOT') return true;

  // STAFF users need specific permission
  if (user.role === 'STAFF') {
    return user.permissions?.includes(permission) || false;
  }

  // For other roles or no role, return false
  return false;
};

/**
 * Check if user has any of the given permissions
 * @param {string[]} permissions - Array of permissions to check
 * @param {Object} user - The user object from localStorage
 * @returns {boolean} - Returns true if user has any of the permissions
 */
export const hasAnyPermission = (permissions, user = null) => {
  return permissions.some(permission => hasPermission(permission, user));
};

/**
 * Check if user has all of the given permissions
 * @param {string[]} permissions - Array of permissions to check
 * @param {Object} user - The user object from localStorage
 * @returns {boolean} - Returns true if user has all permissions
 */
export const hasAllPermissions = (permissions, user = null) => {
  return permissions.every(permission => hasPermission(permission, user));
};

/**
 * Get user from localStorage (helper function)
 * @returns {Object|null} - User object or null
 */
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('loginUser'));
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};