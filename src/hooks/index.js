import { useDispatch, useSelector } from 'react-redux'
import { logout, hydrateUser } from '../redux/slices/authSlice'
import { useEffect } from 'react'

/**
 * Custom hook to use authentication
 */
export const useAuth = () => {
  const dispatch = useDispatch()
  const auth = useSelector((state) => state.auth)

  // Hydrate user from localStorage on mount
  useEffect(() => {
    dispatch(hydrateUser())
  }, [dispatch])

  const handleLogout = () => {
    dispatch(logout())
  }

  return {
    ...auth,
    logout: handleLogout,
  }
}

/**
 * Custom hook to use pagination
 */
export const usePagination = (items, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = React.useState(1)

  const totalPages = Math.ceil(items.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = items.slice(startIndex, endIndex)

  const goToPage = (pageNumber) => {
    setCurrentPage(Math.max(1, Math.min(pageNumber, totalPages)))
  }

  const nextPage = () => goToPage(currentPage + 1)
  const prevPage = () => goToPage(currentPage - 1)

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    nextPage,
    prevPage,
  }
}

/**
 * Custom hook to use window size
 */
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = React.useState({
    width: undefined,
    height: undefined,
  })

  React.useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

/**
 * Custom hook to detect mobile screen
 */
export const useIsMobile = () => {
  const { width } = useWindowSize()
  return width < 768 // Tailwind md breakpoint
}

/**
 * Custom hook to use previous value
 */
export const usePrevious = (value) => {
  const ref = React.useRef()

  React.useEffect(() => {
    ref.current = value
  }, [value])

  return ref.current
}

/**
 * Custom hook for localStorage
 */
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = React.useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  }

  return [storedValue, setValue]
}

/**
 * Custom hook for debounced value
 */
export const useDebouncedValue = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = React.useState(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

/**
 * Custom hook for fetching data
 */
export const useFetch = (url, options = {}) => {
  const [data, setData] = React.useState(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(url, options)
        if (!response.ok) throw new Error(`Error: ${response.statusText}`)
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [url, options])

  return { data, isLoading, error }
}

/**
 * Custom hook for toggle
 */
export const useToggle = (initialState = false) => {
  const [state, setState] = React.useState(initialState)

  const toggle = React.useCallback(() => {
    setState((prev) => !prev)
  }, [])

  return [state, toggle]
}

// Import React since we're using it in some hooks
import React from 'react'

export default {
  useAuth,
  usePagination,
  useWindowSize,
  useIsMobile,
  usePrevious,
  useLocalStorage,
  useDebouncedValue,
  useFetch,
  useToggle,
}
