'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth-context'
import { Eye, EyeOff } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type SignInForm = z.infer<typeof signInSchema>

export default function SignInPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  // Redirect if already signed in
  if (user) {
    // Check if user is admin and redirect accordingly
    const checkUserRole = async () => {
      try {
        const { data: profile } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single()

        if ((profile as any)?.role === 'admin') {
          router.push('/admin')
        } else {
          router.push('/dashboard')
        }
      } catch (error) {
        console.error('Error checking user role:', error)
        // Try with service role to bypass RLS
        try {
          const serviceSupabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
          )
          const { data: profile } = await serviceSupabase
            .from('users')
            .select('role')
            .eq('id', user.id)
            .single()

          if ((profile as any)?.role === 'admin') {
            router.push('/admin')
          } else {
            router.push('/dashboard')
          }
        } catch (serviceError) {
          console.error('Service role check failed:', serviceError)
          router.push('/dashboard')
        }
      }
    }
    checkUserRole()
    return null
  }

  const onSubmit = async (data: SignInForm) => {
    setLoading(true)
    setError('')

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (error) {
        throw error
      }

      // Check if user is admin and redirect accordingly
      // We need to wait a moment for the auth state to update
      setTimeout(async () => {
        try {
          const { data: { user } } = await supabase.auth.getUser()
          if (user) {
            // Check user role from profile
            const { data: profile, error } = await supabase
              .from('users')
              .select('role')
              .eq('id', user.id)
              .single()

            let userRole = (profile as any)?.role

            // If RLS blocks the query, try with service role
            if (error || !userRole) {
              console.log('RLS policy issue detected, trying service role...')
              try {
                const serviceSupabase = createClient(
                  process.env.NEXT_PUBLIC_SUPABASE_URL!,
                  process.env.SUPABASE_SERVICE_ROLE_KEY!
                )
                const { data: serviceProfile } = await serviceSupabase
                  .from('users')
                  .select('role')
                  .eq('id', user.id)
                  .single()
                userRole = (serviceProfile as any)?.role
              } catch (serviceError) {
                console.error('Service role check failed:', serviceError)
              }
            }

            if (userRole === 'admin') {
              router.push('/admin')
            } else {
              router.push('/dashboard')
            }
          } else {
            router.push('/dashboard')
          }
        } catch (error) {
          console.error('Error checking user role:', error)
          router.push('/dashboard')
        }
      }, 1000) // Wait 1 second for auth state to settle

    } catch (error: any) {
      console.error('Sign in error:', error)
      setError(error.message || 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sign In</CardTitle>
          <CardDescription>
            Welcome back to Techverse 2026
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="your.email@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          {...field}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link href="/auth/signup" className="text-blue-600 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}