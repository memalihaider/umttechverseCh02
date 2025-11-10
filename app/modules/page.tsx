'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/supabase'

type Module = Database['public']['Tables']['modules']['Row']

export default function ModulesPage() {
  const [modules, setModules] = useState<Module[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchModules() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('modules')
          .select('*')
          .eq('is_active', true)
          .order('category', { ascending: true })

        if (error) {
          console.error('Error fetching modules:', error)
        } else {
          setModules(data || [])
        }
      } catch (error) {
        console.error('Error fetching modules:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchModules()

    // Set up real-time subscription for modules
    const modulesChannel = supabase
      .channel('modules_page_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'modules'
      }, (payload) => {
        console.log('Modules change on modules page:', payload)
        fetchModules() // Refetch modules when data changes
      })
      .subscribe()

    return () => {
      supabase.removeChannel(modulesChannel)
    }
  }, [])

  const categories = [...new Set(modules.map(module => module.category))]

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

      {/* Header Section */}
      <section className="relative py-24 text-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3 mb-8 hover:bg-purple-500/30 transition-all duration-300">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <Badge className="bg-transparent text-purple-300 border-0 text-sm font-medium">
                Competition Modules
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Choose Your Challenge
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Select from 16 exciting modules spanning development, AI, security, hardware, and more.
              Each module offers unique challenges and learning opportunities to showcase your skills.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>16 Modules Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>Team-Based Competition</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span>Industry Recognition</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span>Expert Mentorship</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          {loading ? (
            <div className="space-y-12">
              {[...Array(3)].map((_, categoryIndex) => (
                <div key={categoryIndex} className="space-y-6">
                  <div className="h-8 bg-slate-700 rounded w-48 animate-pulse"></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, moduleIndex) => (
                      <Card key={moduleIndex} className="animate-pulse bg-slate-800 border-slate-700">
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
                            <div className="h-10 bg-slate-700 rounded w-full"></div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            categories.map((category) => (
              <div key={category} className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {modules
                    .filter((module) => module.category === category)
                    .map((module) => (
                      <div key={module.id} className="group relative">
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                        <Card className="relative hover:shadow-2xl transition-all duration-300 hover:scale-105 group shadow-lg bg-slate-800/60 backdrop-blur-lg border border-slate-700 hover:border-cyan-400/60 rounded-2xl overflow-hidden">
                          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                          <CardHeader className="relative z-10">
                            {module.image_url && (
                              <div className="mb-4 overflow-hidden rounded-lg">
                                <Image
                                  src={module.image_url}
                                  alt={module.title}
                                  width={400}
                                  height={200}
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
                              <Button asChild className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-6 py-2 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                                <Link href={`/register?module=${module.slug}`}>
                                  Register Now
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex flex-col sm:flex-row gap-6 p-8 bg-slate-800/40 backdrop-blur-lg rounded-3xl border border-slate-700/50">
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Ready to Join Techverse 2026?
                </h2>
                <p className="text-xl text-slate-300 mb-6 leading-relaxed">
                  Don't miss out on this incredible opportunity to learn, compete, and network with fellow tech enthusiasts from across Pakistan.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Expert Mentorship</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Industry Recognition</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <span>Rs. 500K+ Prizes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-cyan-400/50 hover:border-cyan-400/70">
                <Link href="/register" className="flex items-center gap-3">
                  <span>Start Your Registration</span>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 px-8 py-4 text-lg font-semibold backdrop-blur-sm shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <Link href="/" className="flex items-center gap-3">
                  <span>Back to Home</span>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}