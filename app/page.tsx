'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'

type TeamMember = Database['public']['Tables']['teams']['Row']
type Sponsor = Database['public']['Tables']['sponsors']['Row']
type Module = Database['public']['Tables']['modules']['Row']

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date('2026-01-09T00:00:00')

    const timer = setInterval(() => {
      const now = new Date()
      const difference = targetDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-4 gap-4 text-center">
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
        <div className="text-4xl font-bold text-white mb-1 animate-pulse">{timeLeft.days}</div>
        <div className="text-sm text-white/80 font-medium">Days</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
        <div className="text-4xl font-bold text-white mb-1 animate-pulse">{timeLeft.hours}</div>
        <div className="text-sm text-white/80 font-medium">Hours</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
        <div className="text-4xl font-bold text-white mb-1 animate-pulse">{timeLeft.minutes}</div>
        <div className="text-sm text-white/80 font-medium">Minutes</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
        <div className="text-4xl font-bold text-white mb-1 animate-pulse">{timeLeft.seconds}</div>
        <div className="text-sm text-white/80 font-medium">Seconds</div>
      </div>
    </div>
  )
}

export default function Home() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  const [modules, setModules] = useState<Module[]>([])
  const [loading, setLoading] = useState({
    team: true,
    sponsors: true,
    modules: true
  })
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch team members (2026)
        const teamPromise = supabase
          .from('teams')
          .select('*')
          .eq('year', 2026)
          .eq('is_active', true)
          .limit(6)

        // Fetch sponsors
        const sponsorPromise = supabase
          .from('sponsors')
          .select('*')
          .eq('is_active', true)

        // Fetch active modules
        const modulePromise = supabase
          .from('modules')
          .select('*')
          .eq('is_active', true)
          .limit(6)

        const [teamResult, sponsorResult, moduleResult] = await Promise.all([
          teamPromise,
          sponsorPromise,
          modulePromise
        ])

        if (teamResult.data) {
          setTeamMembers(teamResult.data)
          setLoading(prev => ({ ...prev, team: false }))
        }

        if (sponsorResult.data) {
          setSponsors(sponsorResult.data)
          setLoading(prev => ({ ...prev, sponsors: false }))
        }

        if (moduleResult.data) {
          setModules(moduleResult.data)
          setLoading(prev => ({ ...prev, modules: false }))
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading({ team: false, sponsors: false, modules: false })
      }
    }

    fetchData()

    // Set up real-time subscriptions
    const setupRealtimeSubscriptions = () => {
      // Teams subscription
      const teamsChannel = supabase
        .channel('home_teams_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'teams'
        }, (payload) => {
          console.log('Teams change on home page:', payload)
          fetchData() // Refetch all data when teams change
        })
        .subscribe()

      // Sponsors subscription
      const sponsorsChannel = supabase
        .channel('home_sponsors_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'sponsors'
        }, (payload) => {
          console.log('Sponsors change on home page:', payload)
          fetchData() // Refetch all data when sponsors change
        })
        .subscribe()

      // Modules subscription
      const modulesChannel = supabase
        .channel('home_modules_changes')
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'modules'
        }, (payload) => {
          console.log('Modules change on home page:', payload)
          fetchData() // Refetch all data when modules change
        })
        .subscribe()

      return () => {
        supabase.removeChannel(teamsChannel)
        supabase.removeChannel(sponsorsChannel)
        supabase.removeChannel(modulesChannel)
      }
    }

    const cleanup = setupRealtimeSubscriptions()
    return cleanup
  }, [])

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
      <section ref={heroRef} className="relative min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20 lg:py-32 z-10">
          <div className={`text-center text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className={`mb-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/30 mb-4 px-4 py-2 text-sm font-medium backdrop-blur-sm hover:bg-purple-500/30 transition-all duration-300">
                Pakistan's Premier Technology Event
              </Badge>
            </div>

            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="block bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                TECHVERSE
              </span>
              <span className="block text-3xl md:text-5xl lg:text-6xl text-cyan-300 mt-2 animate-pulse">
                2026
              </span>
            </h1>

            <p className={`text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-slate-300 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Pakistan's Premier Technology Event
            </p>
            <p className={`text-lg mb-12 max-w-2xl mx-auto text-slate-400 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Join 2000+ participants across 16 exciting modules, workshops, and networking opportunities.
            </p>

            {/* Countdown Timer */}
            <div className={`mb-12 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-2xl font-semibold mb-6 text-slate-300">Event Starts In</h2>
              <CountdownTimer />
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Button asChild size="lg" className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-3 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                <Link href="/register">Register Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 px-8 py-3 backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <Link href="/modules">Explore Modules</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Techverse 2025 Impact
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              A year of innovation, collaboration, and technological advancement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">👥</div>
                  <div className="text-3xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors duration-300">2000+</div>
                  <p className="text-slate-300">Participants</p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">🏢</div>
                  <div className="text-3xl font-bold text-purple-300 mb-2 group-hover:text-purple-200 transition-colors duration-300">50+</div>
                  <p className="text-slate-300">Partner Organizations</p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">💡</div>
                  <div className="text-3xl font-bold text-blue-300 mb-2 group-hover:text-blue-200 transition-colors duration-300">100+</div>
                  <p className="text-slate-300">Innovative Projects</p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <div className="text-4xl mb-4 group-hover:animate-bounce">🏆</div>
                  <div className="text-3xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors duration-300">16</div>
                  <p className="text-slate-300">Exciting Modules</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Business Innovation Spotlight */}
      <section className="py-24 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3 mb-8 hover:bg-purple-500/30 transition-all duration-300">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <Badge className="bg-transparent text-purple-300 border-0 text-sm font-medium">
                  Signature Module
                </Badge>
              </div>

              <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
                Business Innovation
              </h2>

              <div className="text-2xl md:text-3xl text-cyan-300 mb-4 font-light italic">
                "From Idea to Industry in 15 Days"
              </div>

              <p className="text-xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
                Experience Pakistan's most ambitious product development marathon. Transform ideas into industry-ready products through our structured 15-day virtual sprint, expert mentorship, and grand finale showcase at Techverse 2026.
              </p>
            </div>

            {/* Interactive Feature Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 text-center relative z-10">
                    <div className="text-5xl mb-6 group-hover:animate-bounce group-hover:scale-110 transition-transform duration-300">🚀</div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors duration-300">15-Day Sprint</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      Virtual product development marathon with live scoreboard, daily check-ins, and milestone tracking
                    </p>
                    <div className="flex items-center justify-center gap-2 text-cyan-400">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Real-time Progress</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 text-center relative z-10">
                    <div className="text-5xl mb-6 group-hover:animate-bounce group-hover:scale-110 transition-transform duration-300">🏆</div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors duration-300">Expert Jury</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      Industry leaders and venture capitalists evaluate innovation potential and business viability
                    </p>
                    <div className="flex items-center justify-center gap-2 text-purple-400">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Industry Experts</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 text-center relative z-10">
                    <div className="text-5xl mb-6 group-hover:animate-bounce group-hover:scale-110 transition-transform duration-300">🎯</div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors duration-300">Grand Finale</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      3-day on-site hackathon with live streaming, investor pitches, and spectacular awards ceremony
                    </p>
                    <div className="flex items-center justify-center gap-2 text-blue-400">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Live Event</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Enhanced CTA Section */}
            <div className="text-center">
              <div className="inline-flex flex-col sm:flex-row gap-6 p-8 bg-slate-800/40 backdrop-blur-lg rounded-3xl border border-slate-700/50">
                <Button asChild size="lg" className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                  <Link href="/business-innovation" className="flex items-center gap-3">
                    <span>Explore Business Innovation</span>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 px-8 py-4 text-lg font-semibold backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <Link href="/business-portal" className="flex items-center gap-3">
                    <span>Access Portal</span>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  </Link>
                </Button>
              </div>

              {/* Additional Info */}
              <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Live Scoreboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span>Expert Mentorship</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  <span>Rs. 500K+ Prizes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Modules */}
      <section className="py-16 text-white relative">

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Modules
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Discover exciting challenges across technology, business, and innovation
            </p>
          </div>
          {loading.modules ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="h-48 bg-slate-700 rounded-lg mb-4"></div>
                    <div className="flex justify-between items-start">
                      <div className="h-6 bg-slate-700 rounded w-3/4"></div>
                      <div className="h-6 bg-slate-700 rounded w-16"></div>
                    </div>
                    <div className="h-4 bg-slate-700 rounded w-full mt-2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <div className="h-4 bg-slate-700 rounded w-20"></div>
                        <div className="h-4 bg-slate-700 rounded w-24"></div>
                      </div>
                      <div className="h-6 bg-slate-700 rounded w-full"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.slice(0, 6).map((module, index) => (
                <div key={module.id} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                    <CardHeader className="relative z-10">
                      {module.image_url && (
                        <div className="mb-4 overflow-hidden rounded-lg">
                          <img
                            src={module.image_url}
                            alt={module.title}
                            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      )}
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-xl group-hover:text-cyan-300 transition-colors duration-300 text-white">{module.title}</CardTitle>
                        <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-300 group-hover:bg-cyan-500/30 transition-colors duration-300 border border-cyan-400/30">Rs. {module.fee}</Badge>
                      </div>
                      <CardDescription className="text-slate-300">{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Team Size:</span>
                          <span className="font-medium text-cyan-300">{module.team_size_min} - {module.team_size_max} members</span>
                        </div>
                        <Badge variant="outline" className="group-hover:bg-cyan-500/10 group-hover:border-cyan-400/50 transition-all duration-300 text-slate-300 border-slate-600">{module.category}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-300 hover:scale-105 border border-cyan-400/30 text-cyan-300">
              <Link href="/modules">View All Modules</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 text-white relative">

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Our Partners</h2>
          {loading.sponsors ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-4 animate-pulse bg-slate-700 border-slate-600">
                  <CardContent className="p-0 text-center">
                    <div className="h-16 bg-slate-600 rounded mb-4"></div>
                    <div className="h-4 bg-slate-600 rounded w-3/4 mx-auto"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {sponsors
                .filter((sponsor) => (sponsor.type || 'partner') === 'partner')
                .map((sponsor) => (
                <div key={sponsor.id} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative p-4 hover:shadow-xl transition-all duration-300 hover:scale-105 bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                    <CardContent className="p-0 text-center relative z-10">
                      <div className="h-16 flex items-center justify-center mb-3">
                        {sponsor.logo_url ? (
                          <img
                            src={sponsor.logo_url}
                            alt={sponsor.name}
                            className="max-h-full max-w-full object-contain rounded"
                            onError={(e) => {
                              const img = e.currentTarget as HTMLImageElement;
                              const fallback = img.nextElementSibling as HTMLDivElement;
                              if (img && fallback) {
                                img.style.display = 'none';
                                fallback.style.display = 'block';
                              }
                            }}
                          />
                        ) : null}
                        <div
                          className="text-2xl font-bold text-slate-400"
                          style={{ display: sponsor.logo_url ? 'none' : 'block' }}
                        >
                          {sponsor.name.charAt(0)}
                        </div>
                      </div>
                      <h3 className="font-semibold text-sm mb-1 text-white">{sponsor.name}</h3>
                      <Badge variant="secondary" className="text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                        {sponsor.tier}
                      </Badge>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Collaborators */}
      <section className="py-16 text-white relative">

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Our Collaborators</h2>
          {loading.sponsors ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-4 animate-pulse bg-slate-700 border-slate-600">
                  <CardContent className="p-0 text-center">
                    <div className="h-16 bg-slate-600 rounded mb-4"></div>
                    <div className="h-4 bg-slate-600 rounded w-3/4 mx-auto"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {sponsors
                .filter((sponsor) => sponsor.type === 'collaborator')
                .map((sponsor) => (
                <div key={sponsor.id} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative p-4 hover:shadow-xl transition-all duration-300 hover:scale-105 bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-purple-400/60 rounded-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                    <CardContent className="p-0 text-center relative z-10">
                      <div className="h-16 flex items-center justify-center mb-3">
                        {sponsor.logo_url ? (
                          <img
                            src={sponsor.logo_url}
                            alt={sponsor.name}
                            className="max-h-full max-w-full object-contain rounded"
                            onError={(e) => {
                              const img = e.currentTarget as HTMLImageElement;
                              const fallback = img.nextElementSibling as HTMLDivElement;
                              if (img && fallback) {
                                img.style.display = 'none';
                                fallback.style.display = 'block';
                            }
                          }}
                        />
                      ) : null}
                      <div 
                        className="text-2xl font-bold text-slate-400"
                        style={{ display: sponsor.logo_url ? 'none' : 'block' }}
                      >
                        {sponsor.name.charAt(0)}
                      </div>
                    </div>
                    <h3 className="font-semibold text-sm mb-1 text-white">{sponsor.name}</h3>
                    <Badge variant="secondary" className="text-xs bg-purple-500/20 text-purple-300 border border-purple-400/30">
                      {sponsor.tier}
                    </Badge>
                  </CardContent>
                </Card>
              </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Leadership Team Preview */}
      <section className="py-16 text-white relative">

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Passionate leaders driving innovation and excellence at Techverse 2026
            </p>
          </div>
          {loading.team ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6 animate-pulse bg-slate-700 border-slate-600">
                  <CardContent className="p-0 text-center">
                    <div className="w-24 h-24 bg-slate-600 rounded-full mx-auto mb-4"></div>
                    <div className="h-6 bg-slate-600 rounded w-3/4 mx-auto mb-1"></div>
                    <div className="h-4 bg-slate-600 rounded w-1/2 mx-auto mb-3"></div>
                    <div className="h-6 bg-slate-600 rounded w-20 mx-auto"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.slice(0, 6).map((member, index) => (
                <div key={member.id} className="group relative">
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <Card className="relative p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-blue-400/60 rounded-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                    <CardContent className="p-0 text-center relative z-10">
                      <Avatar className="w-24 h-24 mx-auto mb-4 group-hover:ring-4 group-hover:ring-cyan-400/50 transition-all duration-300">
                        <AvatarImage src={member.image_url || ''} alt={member.name} />
                        <AvatarFallback className="bg-linear-to-br from-cyan-500 to-blue-600 text-white text-lg font-semibold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-cyan-300 transition-colors duration-300 text-white">{member.name}</h3>
                      <p className="text-cyan-300 mb-2 font-medium">{member.title}</p>
                      <Badge variant="outline" className="group-hover:bg-blue-500/10 group-hover:border-blue-400/50 transition-all duration-300 text-slate-300 border-slate-600">{member.category}</Badge>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="hover:bg-blue-500/10 hover:border-blue-400/50 hover:text-blue-300 transition-all duration-300 hover:scale-105 border border-blue-400/30 text-blue-300">
              <Link href="/team">View Full Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Techverse 2025 Highlights */}
      <section className="py-16 text-white relative">

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Techverse 2025 Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 text-cyan-300">1,500+</div>
              <div className="text-slate-300">Participants</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 text-purple-300">12</div>
              <div className="text-slate-300">Competition Modules</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 text-blue-300">50+</div>
              <div className="text-slate-300">Partner Companies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 text-cyan-300">25</div>
              <div className="text-slate-300">Universities</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <h3 className="text-xl font-semibold mb-3 text-white">🏆 Grand Prize Winners</h3>
                  <p className="text-slate-300 mb-4">
                    Teams from LUMS and FAST won the grand prize with innovative AI solutions
                  </p>
                  <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    Rs. 500,000 Prize Pool
                  </Badge>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <h3 className="text-xl font-semibold mb-3 text-white">🚀 Startup Incubation</h3>
                  <p className="text-slate-300 mb-4">
                    15 winning teams received mentorship and incubation support
                  </p>
                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border border-purple-400/30">
                    3 Months Program
                  </Badge>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <h3 className="text-xl font-semibold mb-3 text-white">🌟 Industry Recognition</h3>
                  <p className="text-slate-300 mb-4">
                    Featured in national media and recognized by tech industry leaders
                  </p>
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    National Coverage
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl text-slate-300 mb-6">
              Techverse 2026 promises to be even bigger and better!
            </p>
            <Button asChild size="lg" variant="secondary" className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
              <Link href="/register">Join Techverse 2026</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
