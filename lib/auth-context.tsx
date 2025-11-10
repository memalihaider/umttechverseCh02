'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session, AuthChangeEvent } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'

type Profile = Database['public']['Tables']['users']['Row']

interface AuthContextType {
  user: User | null
  profile: Profile | null
  session: Session | null
  loading: boolean
  setProfile: (profile: Profile | null) => void
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, userData: Partial<Profile>) => Promise<{ error: any }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        setSession(session)
        setUser(session?.user ?? null)

        if (session?.user) {
          await fetchProfile(session.user.id)
        } else {
          setProfile(null)
        }

        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for userId:', userId)
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Error fetching profile:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
          userId: userId
        })

        // If profile doesn't exist, that's okay - it might be created later
        if (error.code === 'PGRST116') { // No rows returned
          console.log('Profile does not exist yet for user:', userId)
          setProfile(null)
          setLoading(false)
          return
        }

        // If RLS blocks the query, try with service role for admin check
        if (error.message.includes('infinite recursion') || error.message.includes('policy')) {
          console.log('RLS policy issue detected, trying alternative approach...')
          // For admin users, we might need to handle this differently
          // Let's try to get basic user info from auth metadata or create a minimal profile
          const { data: { user }, error: userError } = await supabase.auth.getUser()
          if (!userError && user) {
            // Check if user has admin role in user metadata
            const isAdmin = user.user_metadata?.role === 'admin' || user.app_metadata?.role === 'admin'
            if (isAdmin) {
              console.log('Creating admin profile for user:', userId)
              // Create a minimal admin profile
              setProfile({
                id: user.id,
                email: user.email || '',
                full_name: user.user_metadata?.full_name || user.email || '',
                cnic: '',
                phone: '',
                university: '',
                roll_no: null,
                role: 'admin',
                created_at: user.created_at,
                updated_at: user.created_at,
              } as Profile)
              setLoading(false)
              return
            }
          }
          setProfile(null)
        } else {
          setProfile(null)
        }
      } else {
        console.log('Profile fetched successfully:', { userId, hasData: !!data })
        setProfile(data)
      }
    } catch (error) {
      console.error('Error fetching profile (catch block):', {
        error: error instanceof Error ? error.message : error,
        stack: error instanceof Error ? error.stack : undefined,
        userId: userId
      })
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { error }
  }

  const signUp = async (email: string, password: string, userData: Partial<Profile>) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) return { error }

    // Note: Profile creation will be handled separately due to RLS
    // The user will need to complete their profile after signup

    return { error: null }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    return { error }
  }

  const value = {
    user,
    profile,
    session,
    loading,
    setProfile,
    signIn,
    signUp,
    signOut,
    resetPassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}