import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Target, Users, Award, BookOpen, Trophy, Calendar, MapPin, Clock, Heart, Lightbulb, Rocket, Globe } from 'lucide-react'

export default function AboutPage() {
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
                About Techverse 2026
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-500">
              Our Story
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Pakistan's premier technology event bringing together innovators, creators, and tech enthusiasts to shape the future of technology in our nation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Target className="h-5 w-5 text-cyan-400" />
                <span>Innovation First</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Users className="h-5 w-5 text-purple-400" />
                <span>Community Driven</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-300">
                <Globe className="h-5 w-5 text-blue-400" />
                <span>Nationwide Impact</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-400 mb-4">Event Date: January 9-11, 2026</p>
              <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                Join us in creating Pakistan's largest technology innovation ecosystem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Our Foundation
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              The core principles that drive our mission and shape our vision for Pakistan's tech future
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardHeader className="text-center relative z-10 pb-4">
                  <Target className="h-16 w-16 mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  <CardTitle className="text-3xl text-white group-hover:text-cyan-300 transition-colors duration-300">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-slate-300 leading-relaxed text-lg text-center">
                    To foster innovation, collaboration, and technological advancement in Pakistan's tech community.
                    We believe in creating opportunities for students, professionals, and entrepreneurs to learn,
                    compete, and grow together in the ever-evolving world of technology.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="flex items-center gap-2 text-cyan-400">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Innovation Through Collaboration</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardHeader className="text-center relative z-10 pb-4">
                  <Lightbulb className="h-16 w-16 mx-auto mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  <CardTitle className="text-3xl text-white group-hover:text-purple-300 transition-colors duration-300">Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-slate-300 leading-relaxed text-lg text-center">
                    To become Pakistan's leading technology event that inspires the next generation of innovators
                    and contributes to the growth of the country's tech ecosystem. We envision a future where
                    technology drives positive change and creates opportunities for all.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="flex items-center gap-2 text-purple-400">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Shaping Tomorrow's Leaders</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              What We Offer
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Comprehensive opportunities for learning, growth, and innovation across multiple domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-cyan-300 transition-colors duration-300 flex items-center gap-3">
                      <Rocket className="h-6 w-6 text-cyan-400" />
                      16 Competition Modules
                    </CardTitle>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 group-hover:bg-cyan-500/30 transition-colors duration-300">
                      Diverse
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Diverse challenges spanning development, AI, security, hardware, and more
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    From web development to robotics, our modules cater to various interests and skill levels.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors duration-300 flex items-center gap-3">
                      <BookOpen className="h-6 w-6 text-purple-400" />
                      Workshops & Learning
                    </CardTitle>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/30 group-hover:bg-purple-500/30 transition-colors duration-300">
                      Hands-on
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Hands-on sessions with industry experts and cutting-edge technologies
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Learn from experienced professionals and gain practical skills in emerging technologies.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-blue-300 transition-colors duration-300 flex items-center gap-3">
                      <Users className="h-6 w-6 text-blue-400" />
                      Networking Opportunities
                    </CardTitle>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/30 group-hover:bg-blue-500/30 transition-colors duration-300">
                      Connect
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Connect with like-minded individuals and industry professionals
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Build valuable connections that can shape your career and future opportunities.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-cyan-300 transition-colors duration-300 flex items-center gap-3">
                      <Award className="h-6 w-6 text-cyan-400" />
                      Certificates & Recognition
                    </CardTitle>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 group-hover:bg-cyan-500/30 transition-colors duration-300">
                      Official
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Showcase your achievements with official Techverse certificates
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Earn certificates that validate your skills and participation in competitive modules.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors duration-300 flex items-center gap-3">
                      <Globe className="h-6 w-6 text-purple-400" />
                      Industry Partnerships
                    </CardTitle>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/30 group-hover:bg-purple-500/30 transition-colors duration-300">
                      Collaborate
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Collaborate with leading tech companies and organizations
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Work with sponsors and partners who provide mentorship and real-world insights.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-white group-hover:text-blue-300 transition-colors duration-300 flex items-center gap-3">
                      <Heart className="h-6 w-6 text-blue-400" />
                      Community Building
                    </CardTitle>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/30 group-hover:bg-blue-500/30 transition-colors duration-300">
                      Together
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-300">
                    Join a vibrant community of tech enthusiasts and innovators
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Become part of a growing community that supports learning and innovation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Event Highlights */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Event Highlights
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Scale and impact that makes Techverse 2026 Pakistan's premier technology event
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <Users className="h-16 w-16 mx-auto mb-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-5xl font-bold text-cyan-300 mb-4 group-hover:text-cyan-200 transition-colors duration-300">2K+</div>
                  <p className="text-slate-300 text-lg font-medium mb-2">Expected Participants</p>
                  <p className="text-slate-400 text-sm">Students, professionals, and tech enthusiasts from across Pakistan</p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <Trophy className="h-16 w-16 mx-auto mb-6 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-5xl font-bold text-purple-300 mb-4 group-hover:text-purple-200 transition-colors duration-300">16</div>
                  <p className="text-slate-300 text-lg font-medium mb-2">Competition Modules</p>
                  <p className="text-slate-400 text-sm">Diverse challenges covering various technology domains</p>
                </CardContent>
              </Card>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                <CardContent className="p-0 text-center relative z-10">
                  <Calendar className="h-16 w-16 mx-auto mb-6 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-5xl font-bold text-blue-300 mb-4 group-hover:text-blue-200 transition-colors duration-300">3</div>
                  <p className="text-slate-300 text-lg font-medium mb-2">Days of Innovation</p>
                  <p className="text-slate-400 text-sm">Intensive learning, competition, and networking experience</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 text-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Event Timeline
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Three days of intensive innovation, competition, and celebration
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 relative z-10">
                    <div className="flex items-center space-x-6">
                      <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-4 py-2 text-sm font-medium group-hover:bg-cyan-500/30 transition-colors duration-300">
                        Jan 9, 2026
                      </Badge>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <MapPin className="h-5 w-5 text-cyan-400" />
                          <h3 className="font-bold text-xl text-white group-hover:text-cyan-300 transition-colors duration-300">Opening Ceremony</h3>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Welcome addresses, keynote speeches, and networking opportunities to kick off Techverse 2026
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>9:00 AM - 6:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            <span>All Participants</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 relative z-10">
                    <div className="flex items-center space-x-6">
                      <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/30 px-4 py-2 text-sm font-medium group-hover:bg-purple-500/30 transition-colors duration-300">
                        Jan 10, 2026
                      </Badge>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Trophy className="h-5 w-5 text-purple-400" />
                          <h3 className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors duration-300">Competition Day 1</h3>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Module competitions, workshops, and technical sessions throughout the day
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>8:00 AM - 8:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Rocket className="h-4 w-4" />
                            <span>All Modules Active</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative bg-slate-800/60 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl group overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all duration-300"></div>
                  <CardContent className="p-0 relative z-10">
                    <div className="flex items-center space-x-6">
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/30 px-4 py-2 text-sm font-medium group-hover:bg-blue-500/30 transition-colors duration-300">
                        Jan 11, 2026
                      </Badge>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Award className="h-5 w-5 text-blue-400" />
                          <h3 className="font-bold text-xl text-white group-hover:text-blue-300 transition-colors duration-300">Competition Day 2 & Closing</h3>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Final competitions, awards ceremony, and spectacular closing celebration
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>8:00 AM - 10:00 PM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Trophy className="h-4 w-4" />
                            <span>Awards & Closing</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}