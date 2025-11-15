"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

interface MemberData {
  email: string
  name?: string
  phone?: string
  subscriptionType?: string
  status?: "active" | "pending" | "cancelled"
  notes?: string
}

interface MemberResponse {
  success: boolean
  memberId?: string
  member?: any
  error?: string
}

export function useMembers() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  const addMember = async (data: MemberData): Promise<MemberResponse> => {
    setLoading(true)
    setError(null)

    try {
      // Get the current user's ID token for authentication
      const token = user ? await user.getIdToken() : null

      const response = await fetch("/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || "Failed to add member")
        return { success: false, error: result.error }
      }

      return { success: true, memberId: result.memberId, member: result.member }
    } catch (err: any) {
      const errorMessage = err.message || "An error occurred"
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const getMembers = async (filters?: { status?: string; subscriptionType?: string }) => {
    setLoading(true)
    setError(null)

    try {
      // Build query string from filters
      const queryParams = new URLSearchParams()
      if (filters?.status) queryParams.append("status", filters.status)
      if (filters?.subscriptionType) queryParams.append("subscriptionType", filters.subscriptionType)

      // Get the current user's ID token for authentication
      const token = user ? await user.getIdToken() : null

      const response = await fetch(`/api/members?${queryParams.toString()}`, {
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || "Failed to fetch members")
        return { success: false, error: result.error }
      }

      return { success: true, members: result.members }
    } catch (err: any) {
      const errorMessage = err.message || "An error occurred"
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  return { addMember, getMembers, loading, error }
}
