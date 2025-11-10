'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'
import {
  Plus,
  Edit,
  Trash2,
  Users,
  Settings,
  FileText,
  Crown,
  Building2,
  Award,
  Menu,
  LogOut,
  Home,
  BarChart3,
  Shield,
  Lightbulb,
  Loader2
} from 'lucide-react'

type Registration = Database['public']['Tables']['registrations']['Row'] & {
  modules: Database['public']['Tables']['modules']['Row']
  users: Database['public']['Tables']['users']['Row']
}

type Team = Database['public']['Tables']['teams']['Row']
type Sponsor = Database['public']['Tables']['sponsors']['Row']
type Content = Database['public']['Tables']['content']['Row']

const teamSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  title: z.string().min(2, 'Title is required'),
  category: z.string().min(1, 'Category is required'),
  image_url: z.string().url().optional().or(z.literal('')),
  linkedin_url: z.string().url().optional().or(z.literal('')),
  year: z.number().min(2020).max(2030),
  is_active: z.boolean(),
})

const sponsorSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  logo_url: z.string().url().optional().or(z.literal('')),
  website_url: z.string().url().optional().or(z.literal('')),
  tier: z.string().min(1, 'Tier is required'),
  type: z.string().min(1, 'Type is required'),
  is_active: z.boolean(),
})

const contentSchema = z.object({
  page: z.string().min(1, 'Page is required'),
  section: z.string().min(1, 'Section is required'),
  title: z.string().optional(),
  content: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal('')),
  is_active: z.boolean(),
})

const moduleSchema = z.object({
  slug: z.string().min(2, 'Slug must be at least 2 characters'),
  title: z.string().min(2, 'Title is required'),
  description: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  fee: z.number().min(0, 'Fee must be non-negative'),
  team_size_min: z.number().min(1, 'Minimum team size must be at least 1'),
  team_size_max: z.number().min(1, 'Maximum team size must be at least 1'),
  image_url: z.string().optional(),
  is_active: z.boolean(),
}).refine((data) => data.team_size_max >= data.team_size_min, {
  message: "Maximum team size must be greater than or equal to minimum team size",
  path: ["team_size_max"],
})

type TeamForm = z.infer<typeof teamSchema>
type SponsorForm = z.infer<typeof sponsorSchema>
type ContentForm = z.infer<typeof contentSchema>
type ModuleForm = z.infer<typeof moduleSchema>

export default function AdminPage() {
  const { user, profile, signOut } = useAuth()
  const router = useRouter()
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  const [content, setContent] = useState<Content[]>([])
  const [modules, setModules] = useState<Database['public']['Tables']['modules']['Row'][]>([])
  const [loading, setLoading] = useState({
    initial: true,
    registrations: false,
    teams: false,
    sponsors: false,
    content: false,
    modules: false,
    operations: {
      teamSubmit: false,
      sponsorSubmit: false,
      contentSubmit: false,
      moduleSubmit: false,
      registrationUpdate: false,
      certificateGeneration: false
    }
  })
  const [activeSection, setActiveSection] = useState('dashboard')

  // Dialog states
  const [teamDialogOpen, setTeamDialogOpen] = useState(false)
  const [sponsorDialogOpen, setSponsorDialogOpen] = useState(false)
  const [contentDialogOpen, setContentDialogOpen] = useState(false)
  const [moduleDialogOpen, setModuleDialogOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<Team | null>(null)
  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null)
  const [editingContent, setEditingContent] = useState<Content | null>(null)
  const [editingModule, setEditingModule] = useState<Database['public']['Tables']['modules']['Row'] | null>(null)
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false)
  const [rejectingRegistration, setRejectingRegistration] = useState<Registration | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false)
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null)

  // Forms
  const teamForm = useForm<TeamForm>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      name: '',
      title: '',
      category: '',
      image_url: '',
      linkedin_url: '',
      year: 2026,
      is_active: true,
    },
  })

  const sponsorForm = useForm<SponsorForm>({
    resolver: zodResolver(sponsorSchema),
    defaultValues: {
      name: '',
      logo_url: '',
      website_url: '',
      tier: '',
      type: '',
      is_active: true,
    },
  })

  const contentForm = useForm<ContentForm>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      page: '',
      section: '',
      title: '',
      content: '',
      image_url: '',
      is_active: true,
    },
  })

  const moduleForm = useForm<ModuleForm>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      slug: '',
      title: '',
      description: '',
      category: '',
      fee: 0,
      team_size_min: 1,
      team_size_max: 1,
      image_url: '',
      is_active: true,
    },
  })

  useEffect(() => {
    if (!user || profile?.role !== 'admin') return

    fetchAllData()

    // Set up real-time subscriptions
    const setupRealtimeSubscriptions = () => {
      // Registrations subscription
      const registrationsChannel = supabase
        .channel('registrations_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'registrations'
        }, (payload) => {
          console.log('Registrations change:', payload)
          fetchAllData()
        })
        .subscribe()

      // Modules subscription
      const modulesChannel = supabase
        .channel('modules_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'modules'
        }, (payload) => {
          console.log('Modules change:', payload)
          fetchAllData()
        })
        .subscribe()

      // Teams subscription
      const teamsChannel = supabase
        .channel('teams_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'teams'
        }, (payload) => {
          console.log('Teams change:', payload)
          fetchAllData()
        })
        .subscribe()

      // Sponsors subscription
      const sponsorsChannel = supabase
        .channel('sponsors_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'sponsors'
        }, (payload) => {
          console.log('Sponsors change:', payload)
          fetchAllData()
        })
        .subscribe()

      // Content subscription
      const contentChannel = supabase
        .channel('content_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'content'
        }, (payload) => {
          console.log('Content change:', payload)
          fetchAllData()
        })
        .subscribe()

      // Certificates subscription
      const certificatesChannel = supabase
        .channel('certificates_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'certificates'
        }, (payload) => {
          console.log('Certificates change:', payload)
          fetchAllData()
        })
        .subscribe()

      return () => {
        supabase.removeChannel(registrationsChannel)
        supabase.removeChannel(modulesChannel)
        supabase.removeChannel(teamsChannel)
        supabase.removeChannel(sponsorsChannel)
        supabase.removeChannel(contentChannel)
        supabase.removeChannel(certificatesChannel)
      }
    }

    const cleanup = setupRealtimeSubscriptions()
    return cleanup
  }, [user, profile])

  useEffect(() => {
    if (!user || profile?.role !== 'admin') {
      router.push('/')
      return
    }

    fetchAllData()
  }, [user, profile, router])

  const fetchAllData = async () => {
    try {
      setLoading(prev => ({ ...prev, initial: true }))

      const [regResult, teamResult, sponsorResult, contentResult, moduleResult] = await Promise.all([
        supabase.from('registrations').select(`
          *,
          modules (*),
          users (*)
        `).order('created_at', { ascending: false }),
        supabase.from('teams').select('*').order('created_at', { ascending: false }),
        supabase.from('sponsors').select('*').order('created_at', { ascending: false }),
        supabase.from('content').select('*').order('created_at', { ascending: false }),
        supabase.from('modules').select('*').order('created_at', { ascending: false }),
      ])

      if (regResult.error) console.error('Error fetching registrations:', regResult.error)
      else setRegistrations(regResult.data || [])

      if (teamResult.error) console.error('Error fetching teams:', teamResult.error)
      else setTeams(teamResult.data || [])

      if (sponsorResult.error) console.error('Error fetching sponsors:', sponsorResult.error)
      else setSponsors(sponsorResult.data || [])

      if (contentResult.error) console.error('Error fetching content:', contentResult.error)
      else setContent(contentResult.data || [])

      if (moduleResult.error) console.error('Error fetching modules:', moduleResult.error)
      else setModules(moduleResult.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(prev => ({ ...prev, initial: false }))
    }
  }

  // Team CRUD functions
  const handleTeamSubmit = async (data: TeamForm) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, teamSubmit: true } }))

      const teamData = {
        name: data.name,
        title: data.title,
        category: data.category,
        image_url: data.image_url || null,
        linkedin_url: data.linkedin_url || null,
        year: data.year,
        is_active: data.is_active,
      } as Database['public']['Tables']['teams']['Insert']

      if (editingTeam) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('teams')
          .update(teamData)
          .eq('id', editingTeam.id)
        if (error) throw error
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('teams')
          .insert(teamData)
        if (error) throw error
      }
      setTeamDialogOpen(false)
      setEditingTeam(null)
      teamForm.reset()
      // Data will be updated via real-time subscription
    } catch (error) {
      console.error('Error saving team:', error)
      alert('Failed to save team member. Please try again.')
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, teamSubmit: false } }))
    }
  }

  const handleEditTeam = (team: Team) => {
    setEditingTeam(team)
    teamForm.reset({
      ...team,
      is_active: team.is_active ?? true,
      image_url: team.image_url || '',
      linkedin_url: team.linkedin_url || '',
    })
    setTeamDialogOpen(true)
  }

  const handleDeleteTeam = async (id: number) => {
    if (confirm('Are you sure you want to delete this team member?')) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('teams')
          .delete()
          .eq('id', id)
        if (error) throw error
        fetchAllData()
      } catch (error) {
        console.error('Error deleting team:', error)
      }
    }
  }

  // Sponsor CRUD functions
  const handleSponsorSubmit = async (data: SponsorForm) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, sponsorSubmit: true } }))

      console.log('Attempting to save sponsor with data:', data)

      if (editingSponsor) {
        console.log('Updating existing sponsor:', editingSponsor.id)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('sponsors')
          .update(data)
          .eq('id', editingSponsor.id)
        if (error) {
          console.error('Supabase update error:', error)
          throw error
        }
        console.log('Sponsor updated successfully')
      } else {
        console.log('Inserting new sponsor')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('sponsors')
          .insert(data)
        if (error) {
          console.error('Supabase insert error:', error)
          throw error
        }
        console.log('Sponsor inserted successfully')
      }
      setSponsorDialogOpen(false)
      setEditingSponsor(null)
      sponsorForm.reset()
      // Data will be updated via real-time subscription
    } catch (error) {
      console.error('Error saving sponsor:', error)
      console.error('Error details:', JSON.stringify(error, null, 2))

      // Show user-friendly error message
      let errorMessage = 'Failed to save sponsor. Please try again.'
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = `Error: ${error.message}`
      } else if (error && typeof error === 'object' && 'details' in error) {
        errorMessage = `Error: ${error.details}`
      }

      alert(errorMessage)
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, sponsorSubmit: false } }))
    }
  }

  const handleEditSponsor = (sponsor: Sponsor) => {
    setEditingSponsor(sponsor)
    sponsorForm.reset({
      ...sponsor,
      is_active: sponsor.is_active ?? true,
      logo_url: sponsor.logo_url || '',
      website_url: sponsor.website_url || '',
      type: sponsor.type || '',
    })
    setSponsorDialogOpen(true)
  }

  const handleDeleteSponsor = async (id: number) => {
    if (confirm('Are you sure you want to delete this sponsor?')) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('sponsors')
          .delete()
          .eq('id', id)
        if (error) throw error
        fetchAllData()
      } catch (error) {
        console.error('Error deleting sponsor:', error)
      }
    }
  }

  // Content CRUD functions
  const handleContentSubmit = async (data: ContentForm) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, contentSubmit: true } }))

      if (editingContent) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('content')
          .update(data)
          .eq('id', editingContent.id)
        if (error) throw error
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('content')
          .insert(data)
        if (error) throw error
      }
      setContentDialogOpen(false)
      setEditingContent(null)
      contentForm.reset()
      // Data will be updated via real-time subscription
    } catch (error) {
      console.error('Error saving content:', error)
      alert('Failed to save content. Please try again.')
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, contentSubmit: false } }))
    }
  }

  const handleEditContent = (contentItem: Content) => {
    setEditingContent(contentItem)
    contentForm.reset({
      ...contentItem,
      is_active: contentItem.is_active ?? true,
      title: contentItem.title || '',
      content: contentItem.content || '',
      image_url: contentItem.image_url || '',
    })
    setContentDialogOpen(true)
  }

  const handleDeleteContent = async (id: number) => {
    if (confirm('Are you sure you want to delete this content?')) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('content')
          .delete()
          .eq('id', id)
        if (error) throw error
        fetchAllData()
      } catch (error) {
        console.error('Error deleting content:', error)
      }
    }
  }

  // Module CRUD functions
  const handleModuleSubmit = async (data: ModuleForm) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, moduleSubmit: true } }))

      const moduleData: Database['public']['Tables']['modules']['Insert'] = {
        slug: data.slug,
        title: data.title,
        description: data.description || null,
        category: data.category,
        fee: data.fee,
        team_size_min: data.team_size_min,
        team_size_max: data.team_size_max,
        image_url: data.image_url || null,
        is_active: data.is_active,
      }

      if (editingModule) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('modules')
          .update(moduleData)
          .eq('id', editingModule.id)
        if (error) throw error
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('modules')
          .insert(moduleData)
        if (error) throw error
      }
      setModuleDialogOpen(false)
      setEditingModule(null)
      moduleForm.reset()
      // Data will be updated via real-time subscription
    } catch (error) {
      console.error('Error saving module:', error)
      alert('Failed to save module. Please try again.')
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, moduleSubmit: false } }))
    }
  }

  const handleEditModule = (module: Database['public']['Tables']['modules']['Row']) => {
    setEditingModule(module)
    moduleForm.reset({
      ...module,
      is_active: module.is_active ?? true,
      description: module.description || '',
      image_url: module.image_url || '',
    })
    setModuleDialogOpen(true)
  }

  const handleDeleteModule = async (id: number) => {
    if (confirm('Are you sure you want to delete this module? This will affect existing registrations.')) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase as any)
          .from('modules')
          .delete()
          .eq('id', id)
        if (error) throw error
        fetchAllData()
      } catch (error) {
        console.error('Error deleting module:', error)
      }
    }
  }

  const updateRegistrationStatus = async (registrationId: number, status: 'approved' | 'rejected', rejectionReason?: string) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, registrationUpdate: true } }))

      // Update the registration status in the database
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase as any)
        .from('registrations')
        .update({ status })
        .eq('id', registrationId)

      if (error) throw error

      // Get the updated registration data for email
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: registration, error: fetchError } = await (supabase as any)
        .from('registrations')
        .select(`
          *,
          users:users!inner(*),
          modules:modules!inner(*)
        `)
        .eq('id', registrationId)
        .single()

      if (fetchError) throw fetchError

      // Send appropriate email via API
      try {
        // Note: Email is stored in Supabase auth, not in the users table
        // For now, we'll skip email sending since we can't access auth.users from client
        console.log('Email sending skipped - email not available in users table (stored in auth.users)')
        /*
        const emailType = status === 'approved' ? 'payment_approved' : 'payment_rejected'
        const response = await fetch('/api/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: emailType,
            email: registration.users.email,
            fullName: registration.users.full_name,
            registrationId: registration.reg_uid,
            moduleName: registration.modules.title,
            reason: rejectionReason
          }),
        })

        if (!response.ok) {
          console.warn('Failed to send email notification')
        }
        */
      } catch (emailError) {
        console.warn('Email sending failed:', emailError)
        // Don't fail the whole operation if email fails
      }

      // Refresh the data
      fetchAllData()
    } catch (error) {
      console.error('Error updating registration status:', error)
      alert('Failed to update registration status. Please try again.')
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, registrationUpdate: false } }))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const generateCertificate = async (registrationId: number) => {
    try {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, certificateGeneration: true } }))

      const response = await fetch('/api/generate-certificate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ registrationId }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate certificate')
      }

      // Refresh data to show updated certificate status
      fetchAllData()

      alert('Certificate generated successfully!')
    } catch (error) {
      console.error('Certificate generation error:', error)
      alert(`Failed to generate certificate: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(prev => ({ ...prev, operations: { ...prev.operations, certificateGeneration: false } }))
    }
  }

  if (!user || (profile?.role !== 'admin' && user.user_metadata?.role !== 'admin' && user.app_metadata?.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Access denied. Admin privileges required.</div>
      </div>
    )
  }

  if (loading.initial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading admin panel...</div>
      </div>
    )
  }

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'registrations', label: 'Registrations', icon: Users },
    { id: 'modules', label: 'Modules', icon: Settings },
    { id: 'business-innovation', label: 'Business Innovation', icon: Lightbulb },
    { id: 'cms', label: 'CMS Content', icon: FileText },
    { id: 'teams', label: 'Teams', icon: Crown },
    { id: 'sponsors', label: 'Sponsors', icon: Building2 },
    { id: 'certificates', label: 'Certificates', icon: Award },
  ]

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{registrations.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {registrations.filter(r => r.status === 'approved').length} approved
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Modules</CardTitle>
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {modules.filter(m => m.is_active).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    of {modules.length} total
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                  <Crown className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {teams.filter(t => t.is_active).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    active members
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Sponsors</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {sponsors.filter(s => s.is_active).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    partners
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Registrations</CardTitle>
                <CardDescription>Latest registration activity</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reg ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Module</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.slice(0, 5).map((registration) => (
                      <TableRow key={registration.id}>
                        <TableCell className="font-mono text-sm">
                          {registration.reg_uid}
                        </TableCell>
                        <TableCell className="font-medium">{registration.users?.full_name}</TableCell>
                        <TableCell>{registration.modules?.title}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(registration.status)}>
                            {registration.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(registration.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'registrations':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Registration Management</CardTitle>
                <CardDescription>
                  Review and manage participant registrations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reg ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Module</TableHead>
                      <TableHead>University</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((registration) => (
                      <TableRow key={registration.id}>
                        <TableCell className="font-mono">
                          {registration.reg_uid}
                        </TableCell>
                        <TableCell>{registration.users?.full_name}</TableCell>
                        <TableCell>{registration.modules?.title}</TableCell>
                        <TableCell>{registration.users?.university}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(registration.status)}>
                            {registration.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(registration.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedRegistration(registration)
                                setDetailsDialogOpen(true)
                              }}
                            >
                              View Details
                            </Button>
                            {registration.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => updateRegistrationStatus(registration.id, 'approved')}
                                  disabled={loading.operations.registrationUpdate}
                                >
                                  {loading.operations.registrationUpdate ? (
                                    <>
                                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                      Processing...
                                    </>
                                  ) : (
                                    'Approve'
                                  )}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                    setRejectingRegistration(registration)
                                    setRejectionReason('')
                                    setRejectDialogOpen(true)
                                  }}
                                >
                                  Reject
                                </Button>
                              </>
                            )}
                            {registration.status === 'approved' && (
                              <Button size="sm" variant="outline">
                                Generate Certificate
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'modules':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Module Management</CardTitle>
                    <CardDescription>
                      Manage competition modules and their settings
                    </CardDescription>
                  </div>
                  <Dialog open={moduleDialogOpen} onOpenChange={setModuleDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => {
                        setEditingModule(null)
                        moduleForm.reset({
                          slug: '',
                          title: '',
                          description: '',
                          category: '',
                          fee: 0,
                          team_size_min: 1,
                          team_size_max: 1,
                          image_url: '',
                          is_active: true,
                        })
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Module
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>
                          {editingModule ? 'Edit Module' : 'Add Module'}
                        </DialogTitle>
                        <DialogDescription>
                          {editingModule ? 'Update module information' : 'Add a new competition module'}
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...moduleForm}>
                        <form onSubmit={moduleForm.handleSubmit(handleModuleSubmit)} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <FormField
                              control={moduleForm.control}
                              name="slug"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Slug</FormLabel>
                                  <FormControl>
                                    <Input placeholder="web-development" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={moduleForm.control}
                              name="category"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Category</FormLabel>
                                  <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="Technical">Technical</SelectItem>
                                      <SelectItem value="Creative">Creative</SelectItem>
                                      <SelectItem value="Business">Business</SelectItem>
                                      <SelectItem value="Gaming">Gaming</SelectItem>
                                      <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={moduleForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                  <Input placeholder="Web Development Competition" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={moduleForm.control}
                            name="description"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Description (Optional)</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Detailed description of the competition module"
                                    className="min-h-24"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={moduleForm.control}
                            name="image_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Image URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <div className="grid grid-cols-3 gap-4">
                            <FormField
                              control={moduleForm.control}
                              name="fee"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Fee (PKR)</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      {...field}
                                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={moduleForm.control}
                              name="team_size_min"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Min Team Size</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      {...field}
                                      onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={moduleForm.control}
                              name="team_size_max"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Max Team Size</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      {...field}
                                      onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={moduleForm.control}
                            name="is_active"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                <FormControl>
                                  <input
                                    type="checkbox"
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="rounded"
                                  />
                                </FormControl>
                                <FormLabel>Active</FormLabel>
                              </FormItem>
                            )}
                          />
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setModuleDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button type="submit" disabled={loading.operations.moduleSubmit}>
                              {loading.operations.moduleSubmit ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Saving...
                                </>
                              ) : (
                                <>
                                  {editingModule ? 'Update' : 'Add'} Module
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Fee</TableHead>
                      <TableHead>Team Size</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {modules.map((module) => (
                      <TableRow key={module.id}>
                        <TableCell className="font-medium">{module.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{module.category}</Badge>
                        </TableCell>
                        <TableCell>
                          {module.image_url ? (
                            <Image
                              src={module.image_url}
                              alt={module.title}
                              width={48}
                              height={48}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <span className="text-gray-400 text-sm">No image</span>
                          )}
                        </TableCell>
                        <TableCell>Rs. {module.fee}</TableCell>
                        <TableCell>
                          {module.team_size_min === module.team_size_max
                            ? module.team_size_min
                            : `${module.team_size_min}-${module.team_size_max}`
                          }
                        </TableCell>
                        <TableCell>
                          <Badge variant={module.is_active ? "default" : "secondary"}>
                            {module.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditModule(module)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteModule(module.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'cms':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Content Management System</CardTitle>
                    <CardDescription>
                      Manage website content and information
                    </CardDescription>
                  </div>
                  <Dialog open={contentDialogOpen} onOpenChange={setContentDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => {
                        setEditingContent(null)
                        contentForm.reset({
                          page: '',
                          section: '',
                          title: '',
                          content: '',
                          image_url: '',
                          is_active: true,
                        })
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Content
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>
                          {editingContent ? 'Edit Content' : 'Add Content'}
                        </DialogTitle>
                        <DialogDescription>
                          {editingContent ? 'Update content information' : 'Add new content'}
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...contentForm}>
                        <form onSubmit={contentForm.handleSubmit(handleContentSubmit)} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <FormField
                              control={contentForm.control}
                              name="page"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Page</FormLabel>
                                  <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select page" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="home">Home</SelectItem>
                                      <SelectItem value="about">About</SelectItem>
                                      <SelectItem value="rules">Rules</SelectItem>
                                      <SelectItem value="schedule">Schedule</SelectItem>
                                      <SelectItem value="contact">Contact</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={contentForm.control}
                              name="section"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Section</FormLabel>
                                  <FormControl>
                                    <Input placeholder="hero, mission, etc." {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={contentForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="Content title" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={contentForm.control}
                            name="content"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Content (Optional)</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Content text"
                                    className="min-h-32"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={contentForm.control}
                            name="image_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Image URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={contentForm.control}
                            name="is_active"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                <FormControl>
                                  <input
                                    type="checkbox"
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="rounded"
                                  />
                                </FormControl>
                                <FormLabel>Active</FormLabel>
                              </FormItem>
                            )}
                          />
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setContentDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button type="submit" disabled={loading.operations.contentSubmit}>
                              {loading.operations.contentSubmit ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Saving...
                                </>
                              ) : (
                                <>
                                  {editingContent ? 'Update' : 'Add'} Content
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Page</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {content.map((contentItem) => (
                      <TableRow key={contentItem.id}>
                        <TableCell className="font-medium capitalize">{contentItem.page}</TableCell>
                        <TableCell>{contentItem.section}</TableCell>
                        <TableCell>{contentItem.title || 'No title'}</TableCell>
                        <TableCell>
                          <Badge variant={contentItem.is_active ? "default" : "secondary"}>
                            {contentItem.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditContent(contentItem)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteContent(contentItem.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'teams':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Team Management</CardTitle>
                    <CardDescription>
                      Manage leadership team members and their information
                    </CardDescription>
                  </div>
                  <Dialog open={teamDialogOpen} onOpenChange={setTeamDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => {
                        setEditingTeam(null)
                        teamForm.reset({
                          name: '',
                          title: '',
                          category: '',
                          image_url: '',
                          linkedin_url: '',
                          year: 2026,
                          is_active: true,
                        })
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Team Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          {editingTeam ? 'Edit Team Member' : 'Add Team Member'}
                        </DialogTitle>
                        <DialogDescription>
                          {editingTeam ? 'Update team member information' : 'Add a new team member'}
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...teamForm}>
                        <form onSubmit={teamForm.handleSubmit(handleTeamSubmit)} className="space-y-4">
                          <FormField
                            control={teamForm.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Full name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl>
                                  <Input placeholder="CEO, Director, etc." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="category"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Category</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Executives">Executives</SelectItem>
                                    <SelectItem value="Directors">Directors</SelectItem>
                                    <SelectItem value="Supervisors">Supervisors</SelectItem>
                                    <SelectItem value="Leads">Leads</SelectItem>
                                    <SelectItem value="Members">Members</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="image_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Image URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="linkedin_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>LinkedIn URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://linkedin.com/in/..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="year"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Year</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    {...field}
                                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={teamForm.control}
                            name="is_active"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                <FormControl>
                                  <input
                                    type="checkbox"
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="rounded"
                                  />
                                </FormControl>
                                <FormLabel>Active</FormLabel>
                              </FormItem>
                            )}
                          />
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setTeamDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button type="submit" disabled={loading.operations.teamSubmit}>
                              {loading.operations.teamSubmit ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Saving...
                                </>
                              ) : (
                                <>
                                  {editingTeam ? 'Update' : 'Add'} Team Member
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teams.map((team) => (
                      <TableRow key={team.id}>
                        <TableCell className="font-medium">{team.name}</TableCell>
                        <TableCell>{team.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{team.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={team.is_active ? "default" : "secondary"}>
                            {team.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditTeam(team)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteTeam(team.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'sponsors':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Sponsor Management</CardTitle>
                    <CardDescription>
                      Manage event sponsors and partners
                    </CardDescription>
                  </div>
                  <Dialog open={sponsorDialogOpen} onOpenChange={setSponsorDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => {
                        setEditingSponsor(null)
                        sponsorForm.reset({
                          name: '',
                          logo_url: '',
                          website_url: '',
                          tier: '',
                          type: '',
                          is_active: true,
                        })
                      }}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Sponsor
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          {editingSponsor ? 'Edit Sponsor' : 'Add Sponsor'}
                        </DialogTitle>
                        <DialogDescription>
                          {editingSponsor ? 'Update sponsor information' : 'Add a new sponsor'}
                        </DialogDescription>
                      </DialogHeader>
                      <Form {...sponsorForm}>
                        <form onSubmit={sponsorForm.handleSubmit(handleSponsorSubmit)} className="space-y-4">
                          <FormField
                            control={sponsorForm.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Company name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={sponsorForm.control}
                            name="tier"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tier</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select tier" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Platinum">Platinum</SelectItem>
                                    <SelectItem value="Gold">Gold</SelectItem>
                                    <SelectItem value="Silver">Silver</SelectItem>
                                    <SelectItem value="Bronze">Bronze</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={sponsorForm.control}
                            name="type"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Type</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="partner">Partner</SelectItem>
                                    <SelectItem value="collaborator">Collaborator</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={sponsorForm.control}
                            name="logo_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Logo URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={sponsorForm.control}
                            name="website_url"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Website URL (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="https://..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={sponsorForm.control}
                            name="is_active"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                <FormControl>
                                  <input
                                    type="checkbox"
                                    checked={field.value}
                                    onChange={field.onChange}
                                    className="rounded"
                                  />
                                </FormControl>
                                <FormLabel>Active</FormLabel>
                              </FormItem>
                            )}
                          />
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setSponsorDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button type="submit" disabled={loading.operations.sponsorSubmit}>
                              {loading.operations.sponsorSubmit ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Saving...
                                </>
                              ) : (
                                <>
                                  {editingSponsor ? 'Update' : 'Add'} Sponsor
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </Form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Website</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sponsors.map((sponsor) => (
                      <TableRow key={sponsor.id}>
                        <TableCell className="font-medium">{sponsor.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{sponsor.tier}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{sponsor.type || 'Not set'}</Badge>
                        </TableCell>
                        <TableCell>
                          {sponsor.website_url ? (
                            <a
                              href={sponsor.website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              Visit
                            </a>
                          ) : (
                            <span className="text-gray-400">No website</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={sponsor.is_active ? "default" : "secondary"}>
                            {sponsor.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditSponsor(sponsor)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteSponsor(sponsor.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )

      case 'certificates':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Certificate Management</CardTitle>
                <CardDescription>
                  Generate and manage participant certificates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Approved Registrations</h3>
                    <Button variant="outline">
                      Generate All Certificates
                    </Button>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Reg ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Module</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Certificate</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {registrations
                        .filter(reg => reg.status === 'approved')
                        .map((registration) => (
                          <TableRow key={registration.id}>
                            <TableCell className="font-mono">
                              {registration.reg_uid}
                            </TableCell>
                            <TableCell>{registration.users?.full_name}</TableCell>
                            <TableCell>{registration.modules?.title}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(registration.status)}>
                                {registration.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={registration.certificate_url ? "default" : "outline"}>
                                {registration.certificate_url ? 'Generated' : 'Not Generated'}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {registration.certificate_url ? (
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => window.open(registration.certificate_url!, '_blank')}
                                  >
                                    View
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => generateCertificate(registration.id)}
                                    disabled={loading.operations.certificateGeneration}
                                  >
                                    {loading.operations.certificateGeneration ? (
                                      <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Generating...
                                      </>
                                    ) : (
                                      'Regenerate'
                                    )}
                                  </Button>
                                </div>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => generateCertificate(registration.id)}
                                  disabled={loading.operations.certificateGeneration}
                                >
                                  {loading.operations.certificateGeneration ? (
                                    <>
                                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                      Generating...
                                    </>
                                  ) : (
                                    'Generate Certificate'
                                  )}
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'business-innovation':
        // Return a component that handles the redirect
        return (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Lightbulb className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Business Innovation Admin</h3>
              <p className="text-gray-600 mb-4">Loading Business Innovation management panel...</p>
              <Button onClick={() => router.push('/admin/business-innovation')}>
                Go to Business Innovation Admin
              </Button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Sheet>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <div className="hidden md:flex md:w-64 md:flex-col">
          <div className="flex flex-col grow bg-white border-r border-gray-200">
            <div className="flex items-center shrink-0 px-4 py-6 border-b border-gray-200">
              <Shield className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">Techverse Admin</h1>
                <p className="text-sm text-gray-500">2026 Management</p>
              </div>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
            <div className="shrink-0 p-4 border-t border-gray-200">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.push('/')}
              >
                <Home className="mr-2 h-4 w-4" />
                Back to Site
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile sidebar */}
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex flex-col h-full">
            <div className="flex items-center shrink-0 px-4 py-6 border-b border-gray-200">
              <Shield className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">Techverse Admin</h1>
                <p className="text-sm text-gray-500">2026 Management</p>
              </div>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id)
                    }}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
            <div className="shrink-0 p-4 border-t border-gray-200">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  router.push('/')
                }}
              >
                <Home className="mr-2 h-4 w-4" />
                Back to Site
              </Button>
            </div>
          </div>
        </SheetContent>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center">
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="md:hidden mr-4">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 capitalize">
                    {navigationItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Manage your Techverse 2026 event
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-500">
                  Welcome, {profile?.full_name || 'Admin'}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    await signOut()
                    router.push('/auth/signin')
                  }}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-y-auto p-6">
            {renderContent()}
          </main>
        </div>

        {/* Rejection Dialog */}
        <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Registration</DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this registration. This will be sent to the participant via email.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Rejection Reason</label>
                <Textarea
                  placeholder="Enter the reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setRejectDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (rejectingRegistration && rejectionReason.trim()) {
                      updateRegistrationStatus(rejectingRegistration.id, 'rejected', rejectionReason.trim())
                      setRejectDialogOpen(false)
                      setRejectingRegistration(null)
                      setRejectionReason('')
                    }
                  }}
                  disabled={!rejectionReason.trim() || loading.operations.registrationUpdate}
                >
                  {loading.operations.registrationUpdate ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Reject Registration'
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Registration Details Dialog */}
        <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Registration Details</DialogTitle>
              <DialogDescription>
                Complete information for registration {selectedRegistration?.reg_uid}
              </DialogDescription>
            </DialogHeader>
            {selectedRegistration && (
              <div className="space-y-6">
                {/* Registration Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Status:</span>
                    <Badge className={getStatusColor(selectedRegistration.status)}>
                      {selectedRegistration.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500">
                    Submitted: {new Date(selectedRegistration.created_at).toLocaleString()}
                  </div>
                </div>

                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                        <p className="text-sm">{selectedRegistration.users?.full_name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">CNIC</label>
                        <p className="text-sm font-mono">{selectedRegistration.users?.cnic}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Phone</label>
                        <p className="text-sm">{selectedRegistration.users?.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">University</label>
                        <p className="text-sm">{selectedRegistration.users?.university}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Roll Number</label>
                        <p className="text-sm">{selectedRegistration.users?.roll_no || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Role</label>
                        <p className="text-sm">{selectedRegistration.users?.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Module Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Module Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Module</label>
                        <p className="text-sm font-medium">{selectedRegistration.modules?.title}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Category</label>
                        <p className="text-sm">{selectedRegistration.modules?.category}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Fee</label>
                        <p className="text-sm">Rs. {selectedRegistration.modules?.fee}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Team Size</label>
                        <p className="text-sm">
                          {selectedRegistration.modules?.team_size_min === selectedRegistration.modules?.team_size_max
                            ? selectedRegistration.modules?.team_size_min
                            : `${selectedRegistration.modules?.team_size_min} - ${selectedRegistration.modules?.team_size_max}`
                          } members
                        </p>
                      </div>
                    </div>
                    {selectedRegistration.modules?.description && (
                      <div className="mt-4">
                        <label className="text-sm font-medium text-gray-500">Description</label>
                        <p className="text-sm mt-1">{selectedRegistration.modules?.description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Team Members */}
                {selectedRegistration.team_members && Array.isArray(selectedRegistration.team_members) && selectedRegistration.team_members.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Team Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedRegistration.team_members.map((member: any, index: number) => (
                          <div key={index} className="border rounded-lg p-3 bg-gray-50">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium">{member.name}</h4>
                                <p className="text-sm text-gray-600">{member.email}</p>
                                {member.rollNo && (
                                  <p className="text-sm text-gray-500">Roll No: {member.rollNo}</p>
                                )}
                              </div>
                              <Badge variant="outline">Team Member {index + 1}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Payment Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Payment Amount</label>
                        <p className="text-sm font-medium">Rs. {selectedRegistration.payment_amount}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Payment Proof</label>
                        <p className="text-sm">
                          {selectedRegistration.payment_proof_url ? (
                            <span className="text-green-600">✓ Uploaded</span>
                          ) : (
                            <span className="text-red-600">✗ Not uploaded</span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Payment Receipt Display */}
                    {selectedRegistration.payment_proof_url && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-gray-500">Payment Receipt</label>
                        <div className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-center">
                            <Image
                              src={selectedRegistration.payment_proof_url}
                              alt="Payment Receipt"
                              width={400}
                              height={300}
                              className="max-w-full h-auto rounded-lg shadow-md"
                              style={{ maxHeight: '400px', objectFit: 'contain' }}
                            />
                          </div>
                          <div className="mt-3 flex justify-center">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(selectedRegistration.payment_proof_url!, '_blank')}
                            >
                              View Full Size
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Bank Details Reminder */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-blue-800 mb-2">Bank Transfer Details</h4>
                      <div className="text-sm text-blue-700 space-y-1">
                        <p><strong>Bank:</strong> Habib Bank Limited (HBL)</p>
                        <p><strong>Account Title:</strong> Techverse 2026</p>
                        <p><strong>Account Number:</strong> 1234-567890-123</p>
                        <p><strong>IBAN:</strong> PK36HABB0012345678901234</p>
                        <p><strong>Branch:</strong> Lahore Main Branch</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setDetailsDialogOpen(false)}
                  >
                    Close
                  </Button>
                  {selectedRegistration.status === 'pending' && (
                    <>
                      <Button
                        onClick={() => {
                          updateRegistrationStatus(selectedRegistration.id, 'approved')
                          setDetailsDialogOpen(false)
                        }}
                        disabled={loading.operations.registrationUpdate}
                      >
                        {loading.operations.registrationUpdate ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          'Approve Registration'
                        )}
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          setRejectingRegistration(selectedRegistration)
                          setRejectionReason('')
                          setRejectDialogOpen(true)
                          setDetailsDialogOpen(false)
                        }}
                      >
                        Reject Registration
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </Sheet>
  )
}