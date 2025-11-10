'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Crown, Medal, Award, Star, Zap, Shield, Trophy, Gem, Sparkles, Users, Target, Rocket, Diamond } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'

type Sponsor = Database['public']['Tables']['sponsors']['Row']

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSponsors() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('sponsors')
          .select('*')
          .eq('is_active', true)
          .order('tier', { ascending: false })
          .order('name')

        if (error) {
          console.error('Error fetching sponsors:', error)
        } else {
          setSponsors(data || [])
        }
      } catch (error) {
        console.error('Error fetching sponsors:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSponsors()

    // Set up real-time subscription for sponsors
    const sponsorsChannel = supabase
      .channel('sponsors_page_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'sponsors'
      }, (payload) => {
        console.log('Sponsors change on sponsors page:', payload)
        fetchSponsors() // Refetch sponsors when data changes
      })
      .subscribe()

    return () => {
      supabase.removeChannel(sponsorsChannel)
    }
  }, [])

  const sponsorshipTiers = [
    {
      name: 'Diamond',
      price: 'PKR 2,000,000',
      icon: Diamond,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
      borderColor: 'border-cyan-400/60',
      glowColor: 'shadow-cyan-500/25',
      benefits: [
        'Exclusive title sponsorship rights',
        'Prime logo placement on all event materials',
        'Keynote speaking opportunity (45 minutes)',
        'Dedicated premium booth space',
        'VIP access to all event activities',
        'Exclusive social media spotlight features',
        'Custom promotional opportunities',
        'Priority participant recruitment',
        'Exclusive networking dinner access',
        'Brand ambassador status'
      ]
    },
    {
      name: 'Platinum',
      price: 'PKR 1,500,000',
      icon: Crown,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-400/60',
      glowColor: 'shadow-purple-500/25',
      benefits: [
        'Prime logo placement on all event materials',
        'Keynote speaking opportunity (30 minutes)',
        'Dedicated booth space with premium location',
        'VIP access to all event activities',
        'Social media spotlight features',
        'Exclusive networking sessions with participants',
        'Custom promotional opportunities',
        'Priority in participant recruitment'
      ]
    },
    {
      name: 'Gold',
      price: 'PKR 1,000,000',
      icon: Trophy,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-400/60',
      glowColor: 'shadow-yellow-500/25',
      benefits: [
        'Prominent logo placement on event materials',
        'Workshop facilitation opportunity (60 minutes)',
        'Booth space in premium area',
        'VIP access to main sessions',
        'Social media features and mentions',
        'Networking opportunities with participants',
        'Logo on participant certificates',
        'Priority job postings on event platform'
      ]
    },
    {
      name: 'Silver',
      price: 'PKR 500,000',
      icon: Medal,
      color: 'text-slate-300',
      bgColor: 'bg-slate-500/20',
      borderColor: 'border-slate-400/60',
      glowColor: 'shadow-slate-500/25',
      benefits: [
        'Logo placement on event website and materials',
        'Technical workshop opportunity (45 minutes)',
        'Booth space in general area',
        'Access to networking events',
        'Social media mentions',
        'Logo on event signage',
        'Participant interaction opportunities'
      ]
    },
    {
      name: 'Bronze',
      price: 'PKR 300,000',
      icon: Award,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/20',
      borderColor: 'border-amber-400/60',
      glowColor: 'shadow-amber-500/25',
      benefits: [
        'Logo display on event website',
        'Recognition in event communications',
        'Access to networking sessions',
        'Social media acknowledgments',
        'Community recognition',
        'Basic networking opportunities'
      ]
    },
    {
      name: 'Startup',
      price: 'PKR 200,000',
      icon: Rocket,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-400/60',
      glowColor: 'shadow-blue-500/25',
      benefits: [
        'Logo on event website',
        'Social media mentions',
        'Access to startup networking sessions',
        'Pitch opportunity in startup showcase',
        'Mentorship connections',
        'Community recognition'
      ]
    },
    {
      name: 'Community',
      price: 'PKR 100,000',
      icon: Users,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-400/60',
      glowColor: 'shadow-green-500/25',
      benefits: [
        'Logo on event website',
        'Social media acknowledgments',
        'Access to community sessions',
        'Recognition in community communications',
        'Networking opportunities',
        'Community partnership status'
      ]
    },
    {
      name: 'Supporter',
      price: 'PKR 50,000',
      icon: Sparkles,
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/20',
      borderColor: 'border-pink-400/60',
      glowColor: 'shadow-pink-500/25',
      benefits: [
        'Logo on event website',
        'Social media acknowledgments',
        'Recognition in event communications',
        'Access to select networking events',
        'Community recognition',
        'Supporter badge status'
      ]
    }
  ]

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Diamond':
        return Diamond
      case 'Platinum':
        return Crown
      case 'Gold':
        return Trophy
      case 'Silver':
        return Medal
      case 'Bronze':
        return Award
      case 'Startup':
        return Rocket
      case 'Community':
        return Users
      case 'Supporter':
        return Sparkles
      default:
        return Star
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Diamond':
        return 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
      case 'Platinum':
        return 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
      case 'Gold':
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
      case 'Silver':
        return 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
      case 'Bronze':
        return 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
      case 'Startup':
        return 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
      case 'Community':
        return 'bg-green-500/20 text-green-300 border border-green-400/30'
      case 'Supporter':
        return 'bg-pink-500/20 text-pink-300 border border-pink-400/30'
      default:
        return 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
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
                Partnership Opportunities
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Our Sponsors
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Meet the visionary organizations powering UMT-TechVerse 2026 and shaping the future of technology in Pakistan
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Target className="h-5 w-5 text-cyan-400" />
                <span>8 Sponsorship Tiers Available</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Users className="h-5 w-5 text-purple-400" />
                <span>Connect with 1000+ Tech Enthusiasts</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">Event Date: January 9-11, 2026</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                Join leading organizations in supporting Pakistan's premier technology innovation event
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Sponsors */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              2026 Sponsors
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              We're proud to partner with these innovative organizations who share our vision for technological advancement
            </p>
          </div>

          {/* Diamond Sponsors */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-cyan-300">Diamond Sponsors</h3>
            {loading ? (
              <div className="grid md:grid-cols-1 gap-6">
                <Card className="h-full animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-6 bg-slate-600 rounded w-24"></div>
                      <div className="h-8 bg-slate-600 rounded w-16"></div>
                    </div>
                    <div className="h-6 bg-slate-600 rounded w-3/4"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-16 bg-slate-600 rounded mb-4"></div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="grid md:grid-cols-1 gap-6">
                {sponsors.filter(s => s.tier === 'Diamond').map((sponsor) => {
                  const IconComponent = getTierIcon(sponsor.tier)
                  return (
                    <div key={sponsor.id} className="group relative cursor-pointer">
                      <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                      <div className="absolute inset-0 bg-linear-to-r from-cyan-400/10 to-purple-400/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100"></div>
                      <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/60 hover:border-cyan-400/80 rounded-2xl p-6 hover:scale-[1.05] hover:rotate-1 transition-all duration-500 group overflow-hidden shadow-2xl shadow-cyan-500/10 hover:shadow-cyan-500/30">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-4 left-4 w-2 h-2 bg-cyan-300 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                        <CardContent className="p-0 relative z-10">
                          <div className="flex items-center justify-between mb-6">
                            <Badge className={`${getTierColor(sponsor.tier)} group-hover:scale-110 transition-transform duration-300`}>
                              <IconComponent className="h-4 w-4 mr-1 group-hover:animate-bounce" />
                              {sponsor.tier}
                            </Badge>
                            {sponsor.website_url && (
                              <Button variant="outline" size="sm" className="bg-slate-700/50 border-slate-600 hover:bg-slate-600/50 text-slate-300 hover:scale-105 transition-all duration-300" asChild>
                                <a href={sponsor.website_url} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-1 group-hover:rotate-12 transition-transform duration-300" />
                                  Visit
                                </a>
                              </Button>
                            )}
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="shrink-0">
                              <div className="w-32 h-32 bg-slate-700/50 rounded-3xl flex items-center justify-center group-hover:bg-slate-600/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-cyan-500/20">
                                {sponsor.logo_url ? (
                                  <img
                                    src={sponsor.logo_url}
                                    alt={sponsor.name}
                                    className="max-h-full max-w-full object-contain rounded-2xl group-hover:scale-105 transition-transform duration-300"
                                  />
                                ) : (
                                  <div className="text-3xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                                    {sponsor.name.charAt(0)}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-2xl text-white group-hover:text-cyan-300 transition-all duration-300 mb-2 group-hover:scale-105 transform">
                                {sponsor.name}
                              </CardTitle>
                              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">Exclusive Diamond Partner</p>
                              <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                <div className="flex items-center gap-2 text-xs text-cyan-400">
                                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
                                  <span>Click to learn more</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Platinum & Gold Sponsors */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-purple-300">Platinum & Gold Sponsors</h3>
            {loading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <Card key={i} className="h-full animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-6 bg-slate-600 rounded w-20"></div>
                        <div className="h-8 bg-slate-600 rounded w-16"></div>
                      </div>
                      <div className="h-6 bg-slate-600 rounded w-3/4"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-16 bg-slate-600 rounded mb-4"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {sponsors.filter(s => s.tier === 'Platinum' || s.tier === 'Gold').map((sponsor) => {
                  const IconComponent = getTierIcon(sponsor.tier)
                  return (
                    <div key={sponsor.id} className="group relative cursor-pointer">
                      <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-yellow-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                      <div className="absolute inset-0 bg-linear-to-r from-purple-400/10 to-yellow-400/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100"></div>
                      <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-[1.04] hover:-rotate-1 transition-all duration-500 group overflow-hidden shadow-2xl hover:shadow-purple-500/30">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-6 left-6 w-2 h-2 bg-yellow-300 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                        <CardContent className="p-0 relative z-10">
                          <div className="flex items-center justify-between mb-4">
                            <Badge className={`${getTierColor(sponsor.tier)} group-hover:scale-110 transition-transform duration-300`}>
                              <IconComponent className="h-4 w-4 mr-1 group-hover:animate-bounce" />
                              {sponsor.tier}
                            </Badge>
                            {sponsor.website_url && (
                              <Button variant="outline" size="sm" className="bg-slate-700/50 border-slate-600 hover:bg-slate-600/50 text-slate-300 hover:scale-105 transition-all duration-300" asChild>
                                <a href={sponsor.website_url} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-1 group-hover:rotate-12 transition-transform duration-300" />
                                  Visit
                                </a>
                              </Button>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="shrink-0">
                              <div className="w-28 h-28 bg-slate-700/50 rounded-2xl flex items-center justify-center group-hover:bg-slate-600/50 group-hover:scale-110 group-hover:rotate-2 transition-all duration-500 shadow-lg group-hover:shadow-purple-500/20">
                                {sponsor.logo_url ? (
                                  <img
                                    src={sponsor.logo_url}
                                    alt={sponsor.name}
                                    className="max-h-full max-w-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-300"
                                  />
                                ) : (
                                  <div className="text-2xl font-bold text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                                    {sponsor.name.charAt(0)}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-all duration-300 group-hover:scale-105 transform">
                                {sponsor.name}
                              </CardTitle>
                              <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                <div className="flex items-center gap-2 text-xs text-purple-400">
                                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
                                  <span>Click to explore</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Other Sponsors */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center text-slate-300">Silver, Bronze & Community Sponsors</h3>
            {loading ? (
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="h-full animate-pulse bg-slate-800/60 backdrop-blur-lg border border-slate-700">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="h-5 bg-slate-600 rounded w-16"></div>
                        <div className="h-6 bg-slate-600 rounded w-8"></div>
                      </div>
                      <div className="h-4 bg-slate-600 rounded w-3/4"></div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="h-12 bg-slate-600 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {sponsors.filter(s => ['Silver', 'Bronze', 'Startup', 'Community', 'Supporter'].includes(s.tier)).map((sponsor) => {
                  const IconComponent = getTierIcon(sponsor.tier)
                  return (
                    <div key={sponsor.id} className="group relative cursor-pointer">
                      <div className="absolute inset-0 bg-linear-to-r from-slate-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                      <div className="absolute inset-0 bg-linear-to-r from-slate-400/10 to-blue-400/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100"></div>
                      <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-slate-600/60 rounded-2xl p-4 hover:scale-[1.03] hover:rotate-1 transition-all duration-500 group overflow-hidden shadow-xl hover:shadow-slate-500/30">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-slate-500/10 rounded-full blur-xl group-hover:bg-slate-500/20 transition-all duration-300"></div>
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-slate-400 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-4 left-4 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                        <CardContent className="p-0 relative z-10">
                          <div className="flex items-center justify-between mb-3">
                            <Badge className={`${getTierColor(sponsor.tier)} group-hover:scale-110 transition-transform duration-300`}>
                              <IconComponent className="h-3 w-3 mr-1 group-hover:animate-bounce" />
                              {sponsor.tier}
                            </Badge>
                            {sponsor.website_url && (
                              <Button variant="outline" size="sm" className="bg-slate-700/50 border-slate-600 hover:bg-slate-600/50 text-slate-300 h-6 w-6 p-0 hover:scale-105 transition-all duration-300" asChild>
                                <a href={sponsor.website_url} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-3 w-3 group-hover:rotate-12 transition-transform duration-300" />
                                </a>
                              </Button>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="shrink-0">
                              <div className="w-20 h-20 bg-slate-700/50 rounded-xl flex items-center justify-center group-hover:bg-slate-600/50 group-hover:scale-110 group-hover:rotate-1 transition-all duration-500 shadow-md group-hover:shadow-slate-500/20">
                                {sponsor.logo_url ? (
                                  <img
                                    src={sponsor.logo_url}
                                    alt={sponsor.name}
                                    className="max-h-full max-w-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                                  />
                                ) : (
                                  <div className="text-lg font-bold text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                                    {sponsor.name.charAt(0)}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <CardTitle className="text-sm text-white group-hover:text-slate-300 transition-all duration-300 truncate group-hover:scale-105 transform">
                                {sponsor.name}
                              </CardTitle>
                              <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                <div className="flex items-center gap-1 text-xs text-slate-400">
                                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></div>
                                  <span>Learn more</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Sponsorship Opportunities
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Join us in shaping the future of technology education in Pakistan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sponsorshipTiers.map((tier, index) => {
              const IconComponent = tier.icon
              return (
                <div key={index} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className={`relative h-full ${tier.bgColor} backdrop-blur-lg ${tier.borderColor} hover:${tier.borderColor.replace('/60', '/80')} rounded-2xl p-6 hover:scale-105 transition-all duration-300 group overflow-hidden ${tier.glowColor} hover:shadow-2xl`}>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                    <CardHeader className="text-center relative z-10 pb-4">
                      <IconComponent className={`h-12 w-12 mx-auto mb-4 ${tier.color}`} />
                      <CardTitle className="text-2xl text-white">{tier.name}</CardTitle>
                      <div className="text-3xl font-bold text-white mt-2">{tier.price}</div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <ul className="space-y-3 text-sm">
                        {tier.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-start gap-2">
                            <div className={`w-1.5 h-1.5 ${tier.color.replace('text-', 'bg-').replace('-400', '-400')} rounded-full mt-2 shrink-0`} />
                            <span className="text-slate-300 leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>

          {/* Contact CTA */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                Become a Sponsor
              </h2>
              <p className="text-slate-300">Ready to support the next generation of technology leaders?</p>
            </div>

            <div className="inline-flex flex-col sm:flex-row gap-6 p-8 bg-slate-800/40 backdrop-blur-lg rounded-3xl border border-slate-700/50">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4 text-white">Partner with Techverse 2026</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Partner with UMT-TechVerse 2026 and gain visibility among Pakistan's brightest tech talent.
                  Contact our sponsorship team to discuss customized partnership opportunities.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Custom Partnership Options</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Dedicated Account Manager</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <span>ROI-Focused Opportunities</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="mailto:sponsorship@techverse2026.pk"
                className="inline-flex items-center gap-3 bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70 rounded-lg"
              >
                <span>Contact Sponsorship Team</span>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}