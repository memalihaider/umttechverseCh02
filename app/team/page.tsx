'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'
import { Users, Crown, Shield, Star, UserCheck, Linkedin, ExternalLink } from 'lucide-react'

type TeamMember = Database['public']['Tables']['teams']['Row']

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTeamMembers() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('teams')
          .select('*')
          .eq('is_active', true)
          .order('year', { ascending: false })
          .order('category')
          .order('name')

        if (error) {
          console.error('Error fetching team members:', error)
        } else {
          setTeamMembers(data || [])
        }
      } catch (error) {
        console.error('Error fetching team members:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTeamMembers()

    // Set up real-time subscription for teams
    const teamsChannel = supabase
      .channel('team_page_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'teams'
      }, (payload) => {
        console.log('Teams change on team page:', payload)
        fetchTeamMembers() // Refetch team members when data changes
      })
      .subscribe()

    return () => {
      supabase.removeChannel(teamsChannel)
    }
  }, [])

  const currentYear = 2026
  const previousYear = 2025

  const currentTeam = teamMembers.filter(member => member.year === currentYear)
  const previousTeam = teamMembers.filter(member => member.year === previousYear)

  const categories = ['Executives', 'Directors', 'Leads', 'Supervisors', 'Members']

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Executives':
        return Crown
      case 'Directors':
        return Shield
      case 'Leads':
        return Star
      case 'Supervisors':
        return UserCheck
      case 'Members':
        return Users
      default:
        return Users
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Executives':
        return 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
      case 'Directors':
        return 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
      case 'Leads':
        return 'bg-green-500/20 text-green-300 border border-green-400/30'
      case 'Supervisors':
        return 'bg-orange-500/20 text-orange-300 border border-orange-400/30'
      case 'Members':
        return 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
      default:
        return 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
    }
  }

  const getCategoryGlow = (category: string) => {
    switch (category) {
      case 'Executives':
        return 'hover:shadow-purple-500/30'
      case 'Directors':
        return 'hover:shadow-blue-500/30'
      case 'Leads':
        return 'hover:shadow-green-500/30'
      case 'Supervisors':
        return 'hover:shadow-orange-500/30'
      case 'Members':
        return 'hover:shadow-slate-500/30'
      default:
        return 'hover:shadow-gray-500/30'
    }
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
                Leadership Team
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Meet Our Team
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              The passionate individuals behind Techverse 2026, working tirelessly to make this event unforgettable and drive innovation in Pakistan's tech ecosystem.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Crown className="h-5 w-5 text-purple-400" />
                <span>Executive Leadership</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Shield className="h-5 w-5 text-blue-400" />
                <span>Dedicated Directors</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Users className="h-5 w-5 text-cyan-400" />
                <span>Expert Team Members</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">Building Pakistan's Tech Future Together</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                From vision to execution, our diverse team brings together expertise, passion, and innovation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <Tabs defaultValue="2026" className="space-y-8">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-slate-800/60 backdrop-blur-lg border border-slate-700 grid w-full grid-cols-2 max-w-md">
                <TabsTrigger value="2026" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 transition-all duration-300">
                  2026 Team
                </TabsTrigger>
                <TabsTrigger value="2025" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300 transition-all duration-300">
                  2025 Legacy
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="2026" className="space-y-16">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Techverse 2026 Leadership
                </h2>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                  Meet the visionaries and experts driving Pakistan's premier technology event
                </p>
              </div>

              {loading ? (
                categories.map((category) => (
                  <div key={category} className="space-y-8">
                    <div className="text-center">
                      <div className="h-8 bg-slate-700 rounded w-48 mx-auto animate-pulse mb-4"></div>
                      <div className="h-6 bg-slate-600 rounded w-64 mx-auto animate-pulse"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {[...Array(4)].map((_, i) => (
                        <Card key={i} className="animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700">
                          <CardContent className="p-6 text-center">
                            <div className="w-24 h-24 bg-slate-700 rounded-full mx-auto mb-4"></div>
                            <div className="h-6 bg-slate-700 rounded w-3/4 mx-auto mb-1"></div>
                            <div className="h-4 bg-slate-700 rounded w-1/2 mx-auto mb-3"></div>
                            <div className="h-6 bg-slate-700 rounded w-20 mx-auto"></div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                categories.map((category) => {
                  const categoryMembers = currentTeam.filter(member => member.category === category)
                  if (categoryMembers.length === 0) return null

                  const IconComponent = getCategoryIcon(category)

                  return (
                    <div key={category} className="space-y-8">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-4">
                          <IconComponent className="h-6 w-6 text-cyan-400" />
                          <h3 className="text-3xl font-bold text-white">{category}</h3>
                        </div>
                        <p className="text-slate-300 text-lg">
                          {category === 'Executives' && 'Strategic vision and leadership'}
                          {category === 'Directors' && 'Department oversight and coordination'}
                          {category === 'Leads' && 'Team leadership and project management'}
                          {category === 'Supervisors' && 'Operational excellence and support'}
                          {category === 'Members' && 'Core contributors and innovators'}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {categoryMembers.map((member) => {
                          const glowClass = getCategoryGlow(member.category)
                          return (
                            <div key={member.id} className="group relative">
                              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                              <Card className={`relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden ${glowClass}`}>
                                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                                <CardContent className="p-6 text-center relative z-10">
                                  <Avatar className="w-24 h-24 mx-auto mb-4 group-hover:ring-4 group-hover:ring-cyan-400/50 transition-all duration-300">
                                    <AvatarImage src={member.image_url || ''} alt={member.name} />
                                    <AvatarFallback className="bg-linear-to-br from-cyan-500 to-blue-600 text-white text-lg font-semibold">
                                      {member.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <h3 className="font-semibold text-lg mb-1 group-hover:text-cyan-300 transition-colors duration-300 text-white">{member.name}</h3>
                                  <p className="text-cyan-300 mb-3 font-medium group-hover:text-cyan-200 transition-colors duration-300">{member.title}</p>
                                  <Badge className={`${getCategoryColor(member.category)} group-hover:scale-110 transition-transform duration-300`}>
                                    {member.category}
                                  </Badge>
                                  {member.linkedin_url && (
                                    <div className="mt-4">
                                      <a
                                        href={member.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300 group-hover:scale-105 transform"
                                      >
                                        <Linkedin className="h-4 w-4" />
                                        <span className="text-sm">LinkedIn</span>
                                        <ExternalLink className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                                      </a>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })
              )}
            </TabsContent>

            <TabsContent value="2025" className="space-y-16">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Techverse 2025 Legacy Team
                </h2>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto opacity-75">
                  The pioneers who started it all - forever in our hearts
                </p>
              </div>

              {loading ? (
                categories.map((category) => (
                  <div key={category} className="space-y-8">
                    <div className="text-center">
                      <div className="h-8 bg-slate-700 rounded w-48 mx-auto animate-pulse mb-4"></div>
                      <div className="h-6 bg-slate-600 rounded w-64 mx-auto animate-pulse"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {[...Array(4)].map((_, i) => (
                        <Card key={i} className="animate-pulse bg-slate-800/40 backdrop-blur-lg border border-slate-700 opacity-60">
                          <CardContent className="p-6 text-center">
                            <div className="w-24 h-24 bg-slate-700 rounded-full mx-auto mb-4"></div>
                            <div className="h-6 bg-slate-700 rounded w-3/4 mx-auto mb-1"></div>
                            <div className="h-4 bg-slate-700 rounded w-1/2 mx-auto mb-3"></div>
                            <div className="h-6 bg-slate-700 rounded w-20 mx-auto"></div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                categories.map((category) => {
                  const categoryMembers = previousTeam.filter(member => member.category === category)
                  if (categoryMembers.length === 0) return null

                  const IconComponent = getCategoryIcon(category)

                  return (
                    <div key={category} className="space-y-8">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-3 bg-slate-800/40 backdrop-blur-lg border border-slate-700 rounded-2xl px-6 py-4 mb-4 opacity-75">
                          <IconComponent className="h-6 w-6 text-purple-400" />
                          <h3 className="text-3xl font-bold text-white">{category} (2025)</h3>
                        </div>
                        <p className="text-slate-300 text-lg opacity-75">
                          The foundation builders of Techverse legacy
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {categoryMembers.map((member) => {
                          const glowClass = getCategoryGlow(member.category)
                          return (
                            <div key={member.id} className="group relative">
                              <div className="absolute inset-0 bg-linear-to-r from-purple-500/15 to-pink-500/15 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                              <Card className={`relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group shadow-lg bg-slate-800/40 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl overflow-hidden opacity-75 ${glowClass}`}>
                                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/8 rounded-full blur-xl group-hover:bg-purple-500/15 transition-all duration-300"></div>
                                <CardContent className="p-6 text-center relative z-10">
                                  <Avatar className="w-24 h-24 mx-auto mb-4 group-hover:ring-4 group-hover:ring-purple-400/50 transition-all duration-300">
                                    <AvatarImage src={member.image_url || ''} alt={member.name} />
                                    <AvatarFallback className="bg-linear-to-br from-purple-500 to-pink-600 text-white text-lg font-semibold">
                                      {member.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <h3 className="font-semibold text-lg mb-1 group-hover:text-purple-300 transition-colors duration-300 text-white">{member.name}</h3>
                                  <p className="text-purple-300 mb-3 font-medium group-hover:text-purple-200 transition-colors duration-300">{member.title}</p>
                                  <Badge variant="outline" className="border-slate-600 text-slate-400 group-hover:border-purple-400/50 group-hover:text-purple-300 transition-all duration-300">
                                    {member.category} (2025)
                                  </Badge>
                                </CardContent>
                              </Card>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}