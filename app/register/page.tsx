'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth-context'
import { Database } from '@/types/supabase'
import { Badge } from '@/components/ui/badge'
import { UserPlus, CreditCard, FileText, CheckCircle, AlertTriangle, Phone, IdCard, Mail, Building, Users, DollarSign, Check, X } from 'lucide-react'

type Module = Database['public']['Tables']['modules']['Row']

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, 'CNIC must be in format: 12345-1234567-1'),
  phone: z.string().regex(/^(\+92|0)?[3][0-4][0-9][0-9]{7}$/, 'Please enter a valid Pakistani phone number'),
  rollNo: z.string().optional(),
  university: z.string().min(2, 'University name is required'),
  email: z.string().email('Please enter a valid email address'),
  moduleId: z.string().min(1, 'Please select a module'),
  teamMembers: z.array(z.object({
    name: z.string().min(2, 'Team member name is required'),
    email: z.string().email('Please enter a valid email'),
    rollNo: z.string().optional(),
  })).optional(),
  paymentAmount: z.number().min(0, 'Payment amount must be positive'),
  paymentProof: z.instanceof(File).optional(),
})

type RegistrationForm = z.infer<typeof registrationSchema>

// Input formatting functions
const formatPhoneNumber = (value: string) => {
  // Remove all non-digits
  const digits = value.replace(/\D/g, '')

  // If starts with 92, add + prefix
  if (digits.startsWith('92') && digits.length >= 12) {
    return `+92${digits.slice(2, 12)}`
  }

  // If starts with 0, replace with +92
  if (digits.startsWith('0') && digits.length >= 11) {
    return `+92${digits.slice(1, 11)}`
  }

  // If just digits starting with 3, add +92 prefix
  if (digits.startsWith('3') && digits.length >= 10) {
    return `+92${digits.slice(0, 10)}`
  }

  return value
}

const formatCNIC = (value: string) => {
  // Remove all non-digits
  const digits = value.replace(/\D/g, '')

  // Format as XXXXX-XXXXXXX-X
  if (digits.length >= 13) {
    return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12, 13)}`
  }

  return value
}

function RegisterFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, profile } = useAuth()
  const [modules, setModules] = useState<Module[]>([])
  const [selectedModule, setSelectedModule] = useState<Module | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState('')
  const [uploadProgress, setUploadProgress] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [cnicChecking, setCnicChecking] = useState(false)
  const [cnicAvailable, setCnicAvailable] = useState<boolean | null>(null)
  const [cnicCheckTimeout, setCnicCheckTimeout] = useState<NodeJS.Timeout | null>(null)

  const form = useForm<RegistrationForm>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: profile?.full_name || '',
      cnic: profile?.cnic || '',
      phone: profile?.phone || '',
      rollNo: profile?.roll_no || '',
      university: profile?.university || '',
      email: user?.email || '',
      teamMembers: undefined, // Make it truly optional
      paymentAmount: 0,
    },
  })

  useEffect(() => {
    async function fetchModules() {
      const { data, error } = await supabase
        .from('modules')
        .select('*')
        .eq('is_active', true)
        .order('title')

      if (error) {
        console.error('Error fetching modules:', error)
      } else {
        setModules(data || [])
      }
    }

    fetchModules()

    // Pre-select module from URL params
    const moduleSlug = searchParams.get('module')
    if (moduleSlug) {
      // Will be set when modules are loaded
    }
  }, [searchParams])

  const watchedModuleId = form.watch('moduleId')

  useEffect(() => {
    if (watchedModuleId && modules.length > 0) {
      const module = modules.find(m => m.id.toString() === watchedModuleId)
      setSelectedModule(module || null)

      if (module) {
        form.setValue('paymentAmount', module.fee)

        // Initialize team members array based on max team size to ensure all fields are controlled
        const maxTeamSize = module.team_size_max
        if (maxTeamSize > 1) {
          // Don't initialize with empty objects - let users add them optionally
          form.setValue('teamMembers', [])
        }

        // Show payment dialog when module is selected
        setShowPaymentDialog(true)
      }
    }
  }, [watchedModuleId, modules, form])

  // CNIC availability checking
  const checkCnicAvailability = async (cnic: string) => {
    if (!cnic || !/^\d{5}-\d{7}-\d{1}$/.test(cnic)) {
      setCnicAvailable(null)
      return
    }

    setCnicChecking(true)
    try {
      const response = await fetch('/api/check-cnic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cnic }),
      })

      if (!response.ok) {
        throw new Error('Failed to check CNIC availability')
      }

      const result = await response.json()
      setCnicAvailable(result.available)
    } catch (error) {
      console.error('CNIC check error:', error)
      setCnicAvailable(null)
    } finally {
      setCnicChecking(false)
    }
  }

  // Debounced CNIC checking
  useEffect(() => {
    const watchedCnic = form.watch('cnic')

    if (cnicCheckTimeout) {
      clearTimeout(cnicCheckTimeout)
    }

    if (watchedCnic && /^\d{5}-\d{7}-\d{1}$/.test(watchedCnic)) {
      const timeout = setTimeout(() => {
        checkCnicAvailability(watchedCnic)
      }, 500) // 500ms debounce

      setCnicCheckTimeout(timeout)
    } else {
      setCnicAvailable(null)
    }

    return () => {
      if (cnicCheckTimeout) {
        clearTimeout(cnicCheckTimeout)
      }
    }
  }, [form.watch('cnic')])

  const uploadToSupabaseStorage = async (file: File): Promise<string> => {
    console.log('Starting server-side upload for file:', file.name)

    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch('/api/upload-receipt', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.details || errorData.error || 'Upload failed')
    }

    const result = await response.json()
    console.log('Server-side upload successful:', result.url)
    return result.url
  }

  const onSubmit = async (data: RegistrationForm) => {
    if (!user) {
      setSubmitError('Please sign in to register')
      return
    }

    // Check CNIC availability before proceeding
    if (cnicAvailable === false) {
      setSubmitError('This CNIC is already registered. Please use a different CNIC.')
      return
    }

    if (cnicAvailable === null && /^\d{5}-\d{7}-\d{1}$/.test(data.cnic)) {
      setSubmitError('Please wait while we verify your CNIC availability.')
      return
    }

    setLoading(true)
    setSubmitError('')
    setSubmitSuccess('')
    setUploadProgress('')

    // Set a timeout for the entire operation (5 minutes for Vercel)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5 * 60 * 1000) // 5 minutes

    try {
      // Check if user profile exists, create it if not
      if (!profile) {
        setUploadProgress('Setting up your profile...')
        console.log('User profile not found, creating profile for user:', user.id)

        const profileResponse = await fetch('/api/create-profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: user.id,
            fullName: data.fullName,
            cnic: data.cnic,
            phone: data.phone,
            rollNo: data.rollNo,
            university: data.university,
          }),
          signal: controller.signal,
        })

        if (!profileResponse.ok) {
          const errorData = await profileResponse.json()
          throw new Error(`Failed to create user profile: ${errorData.details || errorData.error}`)
        }

        console.log('User profile created successfully')
      }

      let paymentProofUrl = null

      // Upload payment proof to Supabase storage if provided
      if (data.paymentProof) {
        setUploadProgress('Uploading payment proof...')
        try {
          paymentProofUrl = await uploadToSupabaseStorage(data.paymentProof)
          setUploadProgress('Payment proof uploaded successfully!')
        } catch (uploadError) {
          console.error('Upload error:', uploadError)
          // Don't fail the entire registration for upload errors
          setSubmitError(`Payment proof upload failed: ${uploadError instanceof Error ? uploadError.message : 'Unknown error'}. Registration will continue without payment proof.`)
          // Continue with registration but show warning
        }
      }

      // Prepare team members data
      const teamMembers = data.teamMembers?.filter(member =>
        member.name && member.email
      ) || []

      setUploadProgress('Creating registration...')

      // Generate registration UID
      const timestamp = Date.now().toString(36)
      const random = Math.random().toString(36).substr(2, 5)
      const regUid = `REG-${timestamp}-${random}`.toUpperCase()

      // Insert registration into database
      const registrationData = {
        reg_uid: regUid,
        user_id: user.id,
        module_id: parseInt(data.moduleId),
        team_members: teamMembers,
        payment_amount: data.paymentAmount,
        payment_proof_url: paymentProofUrl,
        status: 'pending' as const
      }

      const { data: registration, error: regError } = await (supabase as any)
        .from('registrations')
        .insert(registrationData)
        .select()
        .single()

      if (regError) {
        throw new Error(`Failed to create registration: ${regError.message}`)
      }

      setSubmitSuccess('Registration submitted successfully! You will receive a confirmation email shortly.')

      // Clear upload progress
      setUploadProgress('')

      // Redirect to dashboard after a delay
      setTimeout(() => {
        router.push('/dashboard')
      }, 3000)

    } catch (error: any) {
      console.error('Registration error:', error)

      // Handle different types of errors
      if (error.name === 'AbortError') {
        setSubmitError('Request timed out. Please try again.')
      } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        setSubmitError('Network error. Please check your connection and try again.')
      } else {
        setSubmitError(error.message || 'Failed to submit registration')
      }

      setUploadProgress('')
    } finally {
      clearTimeout(timeoutId)
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 relative overflow-hidden">
        {/* Continuous Background Layer */}
        <div className="fixed inset-0 bg-linear-to-br from-slate-900 via-purple-900/20 to-slate-900 pointer-events-none"></div>

        {/* Continuous Purple Light Effects */}
        <div className="fixed inset-0 pointer-events-none">
          {/* Top-left purple glow */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          {/* Bottom-right purple glow */}
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          {/* Center purple reflection */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          {/* Floating purple orbs */}
          <div className="absolute top-20 right-20 w-4 h-4 bg-purple-400 rounded-full blur-sm animate-bounce" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-32 left-16 w-6 h-6 bg-purple-300 rounded-full blur-sm animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-500 rounded-full blur-sm animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
        </div>

        {/* Continuous Dynamic Light Rays */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-bounce" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-purple-400/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-2/3 left-1/3 w-20 h-20 bg-cyan-400/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
          <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Continuous Geometric Shapes */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 right-10 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          <div className="absolute bottom-40 left-20 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-10 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-3/4 right-20 w-2 h-2 bg-purple-300 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="min-h-screen flex items-center justify-center relative z-10">
          <Card className="w-full max-w-md bg-slate-800/90 backdrop-blur-lg border border-slate-700 shadow-2xl">
            <CardHeader className="text-center">
              <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 rounded-full px-4 py-2 mb-4">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <Badge className="bg-transparent text-purple-300 border-0 text-sm font-medium">
                  Authentication Required
                </Badge>
              </div>
              <CardTitle className="text-2xl text-white">Sign In Required</CardTitle>
              <CardDescription className="text-slate-300">
                Please sign in to register for Techverse 2026.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-3 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                <a href="/auth/signin">Sign In to Register</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Continuous Background Layer */}
      <div className="fixed inset-0 bg-linear-to-br from-slate-900 via-purple-900/20 to-slate-900 pointer-events-none"></div>

      {/* Continuous Purple Light Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Top-left purple glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        {/* Bottom-right purple glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        {/* Center purple reflection */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Floating purple orbs */}
        <div className="absolute top-20 right-20 w-4 h-4 bg-purple-400 rounded-full blur-sm animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-32 left-16 w-6 h-6 bg-purple-300 rounded-full blur-sm animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-500 rounded-full blur-sm animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
      </div>

      {/* Continuous Dynamic Light Rays */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-purple-400/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 left-1/3 w-20 h-20 bg-cyan-400/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Continuous Geometric Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute bottom-40 left-20 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-10 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-3/4 right-20 w-2 h-2 bg-purple-300 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 text-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3 mb-8 hover:bg-purple-500/30 transition-all duration-300">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <Badge className="bg-transparent text-purple-300 border-0 text-sm font-medium">
                Registration Portal
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Join Techverse 2026
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Register for Pakistan's premier technology event and be part of an innovative journey that will shape your future in tech.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <UserPlus className="h-5 w-5 text-purple-400" />
                <span>Easy Registration</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <CreditCard className="h-5 w-5 text-blue-400" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <FileText className="h-5 w-5 text-cyan-400" />
                <span>Certificate Ready</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Instant Confirmation</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">University of Management and Technology - Lahore</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                Complete your registration below and secure your spot in the most anticipated tech event of the year
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Card className="bg-slate-800/90 backdrop-blur-lg border border-slate-700 shadow-2xl">
            <CardHeader className="text-center pb-6">
              <div className="inline-flex items-center gap-3 bg-slate-800/80 border border-slate-700 rounded-2xl px-6 py-4 mb-6">
                <UserPlus className="h-8 w-8 text-cyan-400" />
                <CardTitle className="text-3xl font-bold text-white">Register for Techverse 2026</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-lg">
                Fill out the form below to register for your chosen module and join Pakistan's premier technology event.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* Personal Information */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                          <IdCard className="h-5 w-5 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Personal Information</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Enter your full name"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="cnic"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">CNIC</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Input
                                    placeholder="36601-6608749-9"
                                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400 pr-10"
                                    {...field}
                                    onChange={(e) => {
                                      const formatted = formatCNIC(e.target.value)
                                      field.onChange(formatted)
                                    }}
                                  />
                                  {cnicChecking && (
                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-cyan-400"></div>
                                    </div>
                                  )}
                                  {!cnicChecking && cnicAvailable !== null && /^\d{5}-\d{7}-\d{1}$/.test(field.value) && (
                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                      {cnicAvailable ? (
                                        <Check className="h-4 w-4 text-green-400" />
                                      ) : (
                                        <X className="h-4 w-4 text-red-400" />
                                      )}
                                    </div>
                                  )}
                                </div>
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Format: XXXXX-XXXXXXX-X (automatically formatted)
                                {cnicAvailable === false && (
                                  <span className="block text-red-400 font-medium">
                                    This CNIC is already registered. Please use a different CNIC.
                                  </span>
                                )}
                                {cnicAvailable === true && (
                                  <span className="block text-green-400 font-medium">
                                    CNIC is available for registration.
                                  </span>
                                )}
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Phone Number</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="+923096993535"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                  onChange={(e) => {
                                    const formatted = formatPhoneNumber(e.target.value)
                                    field.onChange(formatted)
                                  }}
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Format: +92XXXXXXXXXX (automatically formatted)
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="rollNo"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Roll Number (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="2021-CS-001"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="university"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">University</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Enter your university name"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Email</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="your.email@example.com"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    {/* Module Selection */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Module Selection</h3>
                      </div>

                      <FormField
                        control={form.control}
                        name="moduleId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-300 font-medium">Select Module</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white focus:border-cyan-400 focus:ring-cyan-400">
                                  <SelectValue placeholder="Choose a module" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-slate-800 border-slate-700">
                                {modules.map((module) => (
                                  <SelectItem
                                    key={module.id}
                                    value={module.id.toString()}
                                    className="text-white hover:bg-slate-700 focus:bg-slate-700"
                                  >
                                    {module.title} - Rs. {module.fee}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {selectedModule && (
                        <Card className="bg-slate-800/80 border border-slate-700">
                          <CardContent className="p-6">
                            <h4 className="font-bold text-lg text-white mb-2">{selectedModule.title}</h4>
                            <p className="text-slate-300 mb-3">{selectedModule.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                              <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/30">
                                Team: {selectedModule.team_size_min} - {selectedModule.team_size_max} members
                              </Badge>
                              <Badge className="bg-green-500/20 text-green-300 border border-green-400/30">
                                Fee: Rs. {selectedModule.fee}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    {/* Payment Bank Details Dialog */}
                    <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
                      <DialogContent className="sm:max-w-md bg-slate-800 border-slate-700">
                        <DialogHeader>
                          <DialogTitle className="text-white flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-cyan-400" />
                            Payment Bank Details
                          </DialogTitle>
                          <DialogDescription className="text-slate-300">
                            Please make payment to the following bank account and upload the receipt below.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-700/50 rounded-lg space-y-3 border border-slate-600">
                            <div className="flex justify-between">
                              <span className="font-medium text-slate-300">Bank Name:</span>
                              <span className="text-white">Habib Bank Limited (HBL)</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-slate-300">Account Title:</span>
                              <span className="text-white">Techverse 2026</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-slate-300">Account Number:</span>
                              <span className="text-white">1234-567890-123</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-slate-300">IBAN:</span>
                              <span className="text-white">PK36HABB0012345678901234</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-slate-300">Branch:</span>
                              <span className="text-white">Lahore Main Branch</span>
                            </div>
                            {selectedModule && (
                              <div className="flex justify-between border-t border-slate-600 pt-3">
                                <span className="font-medium text-slate-300">Amount to Pay:</span>
                                <span className="text-lg font-bold text-green-400">Rs. {selectedModule.fee}</span>
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-slate-400 space-y-1">
                            <p>• Make sure to include your full name and selected module in the payment remarks.</p>
                            <p>• Keep the original receipt for verification.</p>
                            <p>• Payments are non-refundable once registration is approved.</p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    {/* Team Members */}
                    {selectedModule && selectedModule.team_size_max > 1 && (
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <Users className="h-5 w-5 text-green-400" />
                          </div>
                          <h3 className="text-xl font-bold text-white">Team Members (Optional)</h3>
                        </div>
                        <p className="text-slate-300">
                          You can add up to {selectedModule.team_size_max - 1} team members for this module. Team members are optional - you can register as an individual if you prefer.
                        </p>

                        <div className="space-y-4">
                          {/* Show existing team members */}
                          {form.watch('teamMembers')?.map((_, index) => (
                            <Card key={index} className="bg-slate-800/80 border border-slate-700">
                              <CardContent className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                  <h4 className="font-semibold text-lg text-white">Team Member {index + 1}</h4>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="border-red-400/50 text-red-300 hover:bg-red-500/20 hover:text-red-200"
                                    onClick={() => {
                                      const currentMembers = form.getValues('teamMembers') || []
                                      const newMembers = currentMembers.filter((_, i) => i !== index)
                                      form.setValue('teamMembers', newMembers)
                                    }}
                                  >
                                    Remove
                                  </Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <FormField
                                    control={form.control}
                                    name={`teamMembers.${index}.name`}
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-slate-300 font-medium">Name</FormLabel>
                                        <FormControl>
                                          <Input
                                            placeholder="Full name"
                                            className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-400 focus:ring-green-400"
                                            {...field}
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  <FormField
                                    control={form.control}
                                    name={`teamMembers.${index}.email`}
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-slate-300 font-medium">Email</FormLabel>
                                        <FormControl>
                                          <Input
                                            type="email"
                                            placeholder="email@example.com"
                                            className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-400 focus:ring-green-400"
                                            {...field}
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  <FormField
                                    control={form.control}
                                    name={`teamMembers.${index}.rollNo`}
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel className="text-slate-300 font-medium">Roll No (Optional)</FormLabel>
                                        <FormControl>
                                          <Input
                                            placeholder="2021-CS-001"
                                            className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-400 focus:ring-green-400"
                                            {...field}
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                </div>
                              </CardContent>
                            </Card>
                          ))}

                          {/* Add team member button */}
                          {(!form.watch('teamMembers') || (form.watch('teamMembers')?.length || 0) < selectedModule.team_size_max - 1) && (
                            <div className="text-center">
                              <Button
                                type="button"
                                variant="outline"
                                className="border-green-400/50 text-green-300 hover:bg-green-500/20 hover:text-green-200"
                                onClick={() => {
                                  const currentMembers = form.getValues('teamMembers') || []
                                  form.setValue('teamMembers', [...currentMembers, { name: '', email: '', rollNo: '' }])
                                }}
                              >
                                <UserPlus className="h-4 w-4 mr-2" />
                                Add Team Member
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Payment */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                          <DollarSign className="h-5 w-5 text-orange-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Payment Details</h3>
                      </div>

                      <Card className="bg-slate-800/80 border border-slate-700">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="h-5 w-5 text-orange-400" />
                              <span className="text-lg font-semibold text-white">Bank Transfer Required</span>
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="border-orange-400/50 text-orange-300 hover:bg-orange-500/20 hover:text-orange-200"
                              onClick={() => setShowPaymentDialog(true)}
                            >
                              View Bank Details
                            </Button>
                          </div>
                          <p className="text-slate-300">
                            Please transfer the exact amount to our bank account. Click "View Bank Details" to see the account information.
                          </p>
                        </CardContent>
                      </Card>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="paymentAmount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Payment Amount (Rs.)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-cyan-400"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                  readOnly
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                This amount will be calculated based on your selected module.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="paymentProof"
                          render={({ field: { value, onChange, ...field } }) => (
                            <FormItem>
                              <FormLabel className="text-slate-300 font-medium">Payment Receipt (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  type="file"
                                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                                  className="bg-slate-700/50 border-slate-600 text-white file:bg-cyan-500 file:text-white file:border-0 file:rounded file:px-3 file:py-1 file:mr-3 file:hover:bg-cyan-600"
                                  {...field}
                                  onChange={(e) => {
                                    const file = e.target.files?.[0]
                                    if (file) {
                                      // Basic client-side validation
                                      const maxSize = 5 * 1024 * 1024; // 5MB
                                      if (file.size > maxSize) {
                                        setSubmitError('File size must be less than 5MB')
                                        e.target.value = '' // Clear the input
                                        return
                                      }

                                      setSelectedFile(file)
                                      setSubmitError('') // Clear any previous errors
                                      onChange(file)
                                    }
                                  }}
                                />
                              </FormControl>
                              <FormDescription className="text-slate-400">
                                Upload a clear image of your payment receipt. Max size: 5MB. Supported formats: JPEG, PNG, GIF, WebP.
                                <br />
                                <strong>Note:</strong> You can submit your registration without a payment proof and upload it later.
                                {selectedFile && (
                                  <span className="block mt-1 text-green-400">
                                    Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                                  </span>
                                )}
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    {submitError && (
                      <Alert className="bg-red-500/10 border-red-400/50">
                        <AlertTriangle className="h-4 w-4 text-red-400" />
                        <AlertDescription className="text-red-300">{submitError}</AlertDescription>
                      </Alert>
                    )}

                    {submitSuccess && (
                      <Alert className="bg-green-500/10 border-green-400/50">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <AlertDescription className="text-green-300">{submitSuccess}</AlertDescription>
                      </Alert>
                    )}

                    {uploadProgress && (
                      <Alert className="bg-blue-500/10 border-blue-400/50">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400 mr-2"></div>
                        <AlertDescription className="text-blue-300">{uploadProgress}</AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70 text-lg font-semibold"
                      disabled={loading || cnicAvailable === false || (cnicAvailable === null && /^\d{5}-\d{7}-\d{1}$/.test(form.watch('cnic')))}
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Submitting Registration...
                        </div>
                      ) : cnicAvailable === false ? (
                        <div className="flex items-center gap-2">
                          <X className="h-5 w-5" />
                          CNIC Already Registered
                        </div>
                      ) : cnicAvailable === null && /^\d{5}-\d{7}-\d{1}$/.test(form.watch('cnic')) ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Checking CNIC...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          Submit Registration
                        </div>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
        </div>
      </section>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div>Loading...</div></div>}>
      <RegisterFormContent />
    </Suspense>
  )
}