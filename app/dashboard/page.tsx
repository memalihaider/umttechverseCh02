'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/lib/auth-context'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'
import { UserPlus, LogOut, FileText, Award, CheckCircle, XCircle, Clock, Users, DollarSign, Download } from 'lucide-react'

type Registration = Database['public']['Tables']['registrations']['Row'] & {
  modules: Database['public']['Tables']['modules']['Row']
}
type Certificate = Database['public']['Tables']['certificates']['Row']

export default function DashboardPage() {
  const { user, profile, signOut } = useAuth()
  const router = useRouter()
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState({
    registrations: true,
    certificates: true
  })

  useEffect(() => {
    if (user) {
      fetchUserData()

      // Set up real-time subscription for user's registrations
      const registrationsChannel = supabase
        .channel('dashboard_registrations_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'registrations',
          filter: `user_id=eq.${user.id}`
        }, (payload) => {
          console.log('User registration change:', payload)
          fetchUserData() // Refetch all data when user's registrations change
        })
        .subscribe()

      return () => {
        supabase.removeChannel(registrationsChannel)
      }
    }
  }, [user])

  const fetchUserData = async () => {
    try {
      setLoading({ registrations: true, certificates: true })

      // Fetch registrations with module details
      const { data: regData, error: regError } = await supabase
        .from('registrations')
        .select(`
          *,
          modules (*)
        `)
        .eq('user_id', user!.id)

      if (regError) {
        console.error('Error fetching registrations:', regError)
      } else {
        const registrations = regData as Registration[] || []
        setRegistrations(registrations)
        setLoading(prev => ({ ...prev, registrations: false }))

        // Fetch certificates for the registrations we just got
        if (registrations && registrations.length > 0) {
          const registrationIds = registrations.map(r => r.id)
          const { data: certData, error: certError } = await supabase
            .from('certificates')
            .select('*')
            .in('registration_id', registrationIds)

          if (certError) {
            console.error('Error fetching certificates:', certError)
          } else {
            setCertificates(certData || [])
          }
        } else {
          setCertificates([])
        }
        setLoading(prev => ({ ...prev, certificates: false }))
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
      setLoading({ registrations: false, certificates: false })
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/20 text-green-300 border border-green-400/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border border-red-400/30'
      default:
        return 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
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

        <div className="flex items-center justify-center min-h-screen relative z-10">
          <div className="group relative">
            <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
            <Card className="relative w-full max-w-md hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-3xl overflow-hidden">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-6">
                  <UserPlus className="h-8 w-8 text-cyan-400" />
                  <CardTitle className="text-3xl font-bold text-white">Access Denied</CardTitle>
                </div>
                <CardDescription className="text-slate-300 text-lg">
                  Please sign in to access your dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70 text-lg font-semibold">
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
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

      {/* Header */}
      <header className="relative bg-slate-900/80 backdrop-blur-lg shadow-lg border-b border-slate-700/50 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Avatar className="relative w-16 h-16 ring-2 ring-cyan-400/50 group-hover:ring-cyan-400/70 transition-all duration-300">
                  <AvatarImage src="" alt={profile?.full_name || user.email} />
                  <AvatarFallback className="bg-linear-to-br from-cyan-500 to-purple-600 text-white text-lg font-semibold">
                    {profile?.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Welcome back!
                </h1>
                <p className="text-slate-300 text-lg">{profile?.full_name || user.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 px-6 py-3 backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={async () => {
                await signOut()
                // Verify sign out was successful
                const { data: { user } } = await supabase.auth.getUser()
                if (!user) {
                  router.push('/auth/signin')
                }
              }}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10">
        <Tabs defaultValue="registrations" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl p-1">
            <TabsTrigger
              value="registrations"
              className="data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300 rounded-xl px-6 py-3"
            >
              <FileText className="h-4 w-4 mr-2" />
              My Registrations
            </TabsTrigger>
            <TabsTrigger
              value="certificates"
              className="data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300 rounded-xl px-6 py-3"
            >
              <Award className="h-4 w-4 mr-2" />
              Certificates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="registrations" className="space-y-8">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-cyan-400" />
                </div>
                <h2 className="text-3xl font-bold text-white">My Registrations</h2>
              </div>
              <Button asChild className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-3 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                <Link href="/register">
                  <UserPlus className="h-4 w-4 mr-2" />
                  New Registration
                </Link>
              </Button>
            </div>

            {loading.registrations ? (
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="group relative">
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <Card key={i} className="relative animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl overflow-hidden">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="h-6 bg-slate-700 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                          </div>
                          <div className="h-6 bg-slate-700 rounded w-20"></div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <div className="h-4 bg-slate-700 rounded w-16 mb-2"></div>
                            <div className="h-5 bg-slate-700 rounded w-24"></div>
                          </div>
                          <div>
                            <div className="h-4 bg-slate-700 rounded w-24 mb-2"></div>
                            <div className="h-5 bg-slate-700 rounded w-20"></div>
                          </div>
                          <div>
                            <div className="h-4 bg-slate-700 rounded w-16 mb-2"></div>
                            <div className="h-5 bg-slate-700 rounded w-28"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            ) : registrations.length === 0 ? (
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                  <CardContent className="p-12 text-center relative z-10">
                    <div className="text-6xl mb-6">📝</div>
                    <p className="text-slate-300 mb-6 text-lg">You haven't registered for any modules yet.</p>
                    <Button asChild className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                      <Link href="/modules">Browse Modules</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="grid gap-6">
                {registrations.map((registration) => (
                  <div key={registration.id} className="group relative">
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                      <CardHeader className="relative z-10">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-2xl group-hover:text-cyan-300 transition-colors duration-300 text-white">{registration.modules?.title}</CardTitle>
                            <CardDescription className="text-slate-300 text-lg">
                              Registration ID: <span className="font-mono text-cyan-400">{registration.reg_uid}</span>
                            </CardDescription>
                          </div>
                          <Badge className={`${getStatusColor(registration.status)} border border-current/30 backdrop-blur-sm`}>
                            {registration.status.charAt(0).toUpperCase() + registration.status.slice(1)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                              <FileText className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-400 font-medium">Module</p>
                              <p className="font-semibold text-blue-300">{registration.modules?.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                              <DollarSign className="h-5 w-5 text-green-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-400 font-medium">Payment Amount</p>
                              <p className="font-semibold text-green-300">Rs. {registration.payment_amount}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                              <Clock className="h-5 w-5 text-purple-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-400 font-medium">Submitted</p>
                              <p className="font-semibold text-purple-300">
                                {new Date(registration.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>

                        {registration.team_members && Array.isArray(registration.team_members) && registration.team_members.length > 0 && (
                          <div className="mb-6 p-4 bg-slate-700/50 rounded-xl border border-slate-600">
                            <div className="flex items-center gap-3 mb-3">
                              <Users className="h-5 w-5 text-cyan-400" />
                              <p className="text-sm text-slate-300 font-medium">Team Members</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {registration.team_members.map((member: any, index: number) => (
                                <Badge key={index} variant="outline" className="bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-600/50 transition-colors duration-300">
                                  {member.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {registration.status === 'rejected' && registration.rejection_reason && (
                          <div className="p-4 bg-red-500/10 border border-red-400/50 rounded-xl mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <XCircle className="h-5 w-5 text-red-400" />
                              <p className="text-sm text-red-300 font-medium">Rejection Reason</p>
                            </div>
                            <p className="text-red-200">{registration.rejection_reason}</p>
                          </div>
                        )}

                        {registration.status === 'approved' && (
                          <div className="flex gap-3">
                            <Button variant="outline" size="sm" className="border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 transition-all duration-300 hover:scale-105">
                              <Download className="h-4 w-4 mr-2" />
                              Download Certificate
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="certificates" className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Award className="h-5 w-5 text-purple-400" />
              </div>
              <h2 className="text-3xl font-bold text-white">My Certificates</h2>
            </div>

            {loading.certificates ? (
              <div className="space-y-6">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="group relative">
                    <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                    <Card key={i} className="relative animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="h-6 bg-slate-700 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                          </div>
                          <div className="h-10 bg-slate-700 rounded w-32"></div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            ) : certificates.length === 0 ? (
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                  <CardContent className="p-12 text-center relative z-10">
                    <div className="text-6xl mb-6">🏆</div>
                    <p className="text-slate-300 mb-4 text-lg">No certificates available yet.</p>
                    <p className="text-slate-400 text-base">
                      Certificates will be available once your registrations are approved.
                    </p>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="grid gap-6">
                {certificates.map((certificate) => {
                  const registration = registrations.find(r => r.id === certificate.registration_id)
                  return (
                    <div key={certificate.id} className="group relative">
                      <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                      <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                        <CardContent className="p-8 relative z-10">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-linear-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <Award className="h-8 w-8 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-2xl mb-1 text-white group-hover:text-purple-300 transition-colors duration-300">
                                  {registration?.modules?.title}
                                </h3>
                                <p className="text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
                                  Generated on {new Date(certificate.generated_at).toLocaleDateString()}
                                </p>
                                <Badge variant="secondary" className="mt-2 bg-purple-500/20 text-purple-300 border border-purple-400/30">
                                  Certificate Available
                                </Badge>
                              </div>
                            </div>
                            <Button
                              asChild
                              className="bg-linear-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-6 py-3 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-purple-400/50 hover:border-purple-400/70"
                            >
                              <a href={certificate.file_url} target="_blank" rel="noopener noreferrer">
                                <Download className="h-4 w-4 mr-2" />
                                Download Certificate
                              </a>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}