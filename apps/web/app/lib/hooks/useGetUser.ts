import { useGetUserByTokenQuery } from '../services/authApi'
import { useEffect, useState, useRef } from 'react'

export const useGetUser = () => {
  const [token, setToken] = useState<string | null>(null)
  const hasRunRef = useRef(false)

  useEffect(() => {
    // Only run this effect once on mount
    if (hasRunRef.current) return
    hasRunRef.current = true

    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
    }
  }, [])

  const { data: user, isLoading, error } = useGetUserByTokenQuery(undefined, { 
    skip: !token 
  })

  return {
    user,
    isLoading,
    error,
    token
  }
}
