"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { mockUsers, type User } from "./store"

interface AuthContextType {
  user: User | null
  login: (email: string) => boolean
  logout: () => void
  signup: (name: string, email: string, role?: "customer" | "store_owner") => User
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback((email: string) => {
    // Mock login - finds user by email
    const foundUser = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (foundUser) {
      setUser(foundUser)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const signup = useCallback((name: string, email: string, role: "customer" | "store_owner" = "customer") => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      createdAt: new Date().toISOString().split("T")[0],
    }
    mockUsers.push(newUser)
    setUser(newUser)
    return newUser
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
