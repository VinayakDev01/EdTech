/**
 * LocalStorage helper utilities
 * Provides type-safe access to localStorage with JSON serialization
 */

const STORAGE_PREFIX = 'learnhub_'

export const storageHelpers = {
  /**
   * Set item in localStorage
   */
  set: (key, value) => {
    try {
      const serialized = JSON.stringify(value)
      localStorage.setItem(`${STORAGE_PREFIX}${key}`, serialized)
    } catch (error) {
      console.error(`Error saving to localStorage: ${key}`, error)
    }
  },

  /**
   * Get item from localStorage
   */
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(`${STORAGE_PREFIX}${key}`)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error reading from localStorage: ${key}`, error)
      return defaultValue
    }
  },

  /**
   * Remove item from localStorage
   */
  remove: (key) => {
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}${key}`)
    } catch (error) {
      console.error(`Error removing from localStorage: ${key}`, error)
    }
  },

  /**
   * Clear all localStorage items
   */
  clear: () => {
    try {
      const keys = Object.keys(localStorage)
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.removeItem(key)
        }
      })
    } catch (error) {
      console.error('Error clearing localStorage', error)
    }
  },

  /**
   * Check if key exists
   */
  has: (key) => {
    return localStorage.getItem(`${STORAGE_PREFIX}${key}`) !== null
  },
}

/**
 * Session Storage helpers
 */
export const sessionHelpers = {
  set: (key, value) => {
    try {
      sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
    } catch (error) {
      console.error(`Error saving to sessionStorage: ${key}`, error)
    }
  },

  get: (key, defaultValue = null) => {
    try {
      const item = sessionStorage.getItem(`${STORAGE_PREFIX}${key}`)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error reading from sessionStorage: ${key}`, error)
      return defaultValue
    }
  },

  remove: (key) => {
    try {
      sessionStorage.removeItem(`${STORAGE_PREFIX}${key}`)
    } catch (error) {
      console.error(`Error removing from sessionStorage: ${key}`, error)
    }
  },

  clear: () => {
    try {
      sessionStorage.clear()
    } catch (error) {
      console.error('Error clearing sessionStorage', error)
    }
  },
}

export default {
  storageHelpers,
  sessionHelpers,
}
