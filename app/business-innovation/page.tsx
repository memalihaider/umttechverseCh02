'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, Users, Trophy, Target, Zap, Award, Star, TrendingUp, Eye, Code, Lightbulb } from 'lucide-react'

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date('2025-12-28T00:00:00') // Phase 1 start date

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
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
        <div className="text-3xl font-bold text-white">{timeLeft.days}</div>
        <div className="text-sm text-white/80">Days</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
        <div className="text-3xl font-bold text-white">{timeLeft.hours}</div>
        <div className="text-sm text-white/80">Hours</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
        <div className="text-3xl font-bold text-white">{timeLeft.minutes}</div>
        <div className="text-sm text-white/80">Minutes</div>
      </div>
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
        <div className="text-3xl font-bold text-white">{timeLeft.seconds}</div>
        <div className="text-sm text-white/80">Seconds</div>
      </div>
    </div>
  )
}

export default function BusinessInnovationPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center text-white">
            <Badge className="bg-purple-500/20 text-purple-200 border-purple-400/30 mb-6">
              Techverse 2026 Signature Module
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Business
              <span className="block text-3xl md:text-5xl lg:text-6xl text-purple-300">
                Innovation
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90">
              "From Idea to Industry in 15 Days"
            </p>
            <p className="text-lg mb-12 max-w-2xl mx-auto text-white/80">
              Pakistan's most ambitious product development marathon. Transform 100 curated ideas into industry-ready products through expert mentorship, live evaluation, and a grand finale showcase.
            </p>

            {/* Countdown Timer */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6">Phase 1 Starts In</h2>
              <CountdownTimer />
            </div>

            {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-blue-50 px-8 py-3">
                <Link href="/business-portal">My Portal</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3">
                <Link href="/business-dashboard">Global Dashboard</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3">
                <Link href="/register">Register Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">What is Business Innovation?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="text-purple-600" />
                    Mission
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Create a structured pathway for students to experience the complete product development lifecycle, from concept to market-ready solution, mirroring real-world startup journeys.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="text-blue-600" />
                    Innovation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    100 carefully curated product ideas covering emerging technologies, social impact solutions, and business opportunities across multiple industries.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-linear-to-r from-purple-50 to-blue-50 rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-4 text-center">Why Business Innovation Stands Out</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">🎯</div>
                  <h4 className="font-semibold mb-2">Real-World Experience</h4>
                  <p className="text-sm text-gray-600">Complete product development cycle with industry mentors</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <h4 className="font-semibold mb-2">Live Evaluation</h4>
                  <p className="text-sm text-gray-600">Transparent judging with real-time progress tracking</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🚀</div>
                  <h4 className="font-semibold mb-2">Industry Recognition</h4>
                  <p className="text-sm text-gray-600">Direct exposure to VCs, CTOs, and industry leaders</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Phased Execution Plan */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Phased Execution Plan</h2>

          {/* Phase 1 */}
          <div className="mb-16">
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-purple-600 to-purple-700 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Phase 1: The 15-Day Virtual Sprint</CardTitle>
                    <CardDescription className="text-purple-100">
                      December 28, 2025 - January 6, 2026
                    </CardDescription>
                  </div>
                  <Badge className="bg-white/20 text-white">Pre-Event</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Target className="text-purple-600" />
                      Key Actions
                    </h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>Launch "Idea Pool" with 100 curated product ideas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>Live scoreboard tracking team progress</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>Dedicated Discord/Slack channels per idea</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>End-to-end product submission by Jan 6</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Users className="text-purple-600" />
                      Your Role
                    </h3>
                    <p className="text-gray-600 mb-4">Facilitator & Platform Provider</p>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong>Live Scoreboard Features:</strong> Team Name, Selected Idea, Progress Milestones, Social Proof
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Phase 2 */}
          <div className="mb-16">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-blue-600 to-blue-700 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Phase 2: The Expert Filter & The Pivot</CardTitle>
                    <CardDescription className="text-blue-100">
                      January 7-8, 2026
                    </CardDescription>
                  </div>
                  <Badge className="bg-white/20 text-white">Selection</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Award className="text-blue-600" />
                      Key Actions
                    </h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Expert jury reviews all 100 submissions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Announce Top 30 teams on January 8</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Release "Genesis Gauntlet - Advanced" challenges</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>Teams pick new advanced product ideas</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Trophy className="text-blue-600" />
                      Judging Criteria
                    </h3>
                    <div className="space-y-2">
                      <Badge variant="outline" className="mr-2">Innovation</Badge>
                      <Badge variant="outline" className="mr-2">Technical Execution</Badge>
                      <Badge variant="outline" className="mr-2">Business Potential</Badge>
                      <Badge variant="outline">User Experience</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Phase 3 */}
          <div>
            <Card className="border-indigo-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-indigo-600 to-indigo-700 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Phase 3: Techverse 2026 - The Grand Finale</CardTitle>
                    <CardDescription className="text-indigo-100">
                      January 9-11, 2026
                    </CardDescription>
                  </div>
                  <Badge className="bg-white/20 text-white">On-Site</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-8">
                  {/* Day 1 */}
                  <div className="border-l-4 border-indigo-500 pl-6">
                    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="text-indigo-600" />
                      Day 1: Build & Stream (Jan 9)
                    </h3>
                    <p className="text-gray-600 mb-4">Theme: Foundation & Execution</p>
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="font-medium mb-2">10-Hour Live Hackathon</p>
                      <ul className="text-sm space-y-1">
                        <li>• 09:00-10:30 AM: Workshop on Agile MVP Development</li>
                        <li>• 10:30 AM-08:30 PM: Live coding with streaming</li>
                        <li>• Hourly scoreboard updates</li>
                        <li>• Code freeze at 08:30 PM</li>
                      </ul>
                    </div>
                  </div>

                  {/* Day 2 */}
                  <div className="border-l-4 border-indigo-500 pl-6">
                    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="text-indigo-600" />
                      Day 2: Enhance & Fortify (Jan 10)
                    </h3>
                    <p className="text-gray-600 mb-4">Theme: Advanced Integration & Security</p>
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="font-medium mb-2">12-Hour Deep Dive</p>
                      <ul className="text-sm space-y-1">
                        <li>• 09:00-10:30 AM: Workshop on Security & AI Integration</li>
                        <li>• 10:30 AM-10:30 PM: Advanced development</li>
                        <li>• Live streaming continues</li>
                        <li>• Final code freeze at 10:30 PM</li>
                      </ul>
                    </div>
                  </div>

                  {/* Day 3 */}
                  <div className="border-l-4 border-indigo-500 pl-6">
                    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="text-indigo-600" />
                      Day 3: Polish & Pitch (Jan 11)
                    </h3>
                    <p className="text-gray-600 mb-4">Theme: Storytelling & Showcase</p>
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="font-medium mb-2">Final Showcase & Awards</p>
                      <ul className="text-sm space-y-1">
                        <li>• 09:00 AM-01:00 PM: Final documentation sprint</li>
                        <li>• 01:00-05:00 PM: Grand finale pitch (5 min pitch + 3 min Q&A each)</li>
                        <li>• 05:30 PM: Awards ceremony with industry VCs and CTOs</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Critical Success Factors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Star className="text-yellow-500" />
                  Platform & Tech
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-gray-600">
                  <li>• Robust web portal</li>
                  <li>• Professional streaming setup</li>
                  <li>• Reliable infrastructure</li>
                  <li>• Multi-camera coverage</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="text-blue-500" />
                  Mentorship
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-gray-600">
                  <li>• Expert workshop speakers</li>
                  <li>• Online mentors per idea</li>
                  <li>• Final jury panel</li>
                  <li>• Clear judging rubric</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="text-purple-500" />
                  Marketing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-gray-600">
                  <li>• Pre-event hype campaign</li>
                  <li>• Live scoreboard promotion</li>
                  <li>• Social media teasers</li>
                  <li>• Major news spikes</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="text-green-500" />
                  Logistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-gray-600">
                  <li>• Prime venue location</li>
                  <li>• High-speed internet backup</li>
                  <li>• Quality swag & prizes</li>
                  <li>• Dedicated quiet zones</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Live Scoreboard Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Live Scoreboard</h2>
          <div className="max-w-6xl mx-auto">
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-purple-600 to-purple-700 text-white">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <TrendingUp className="text-purple-200" />
                  Real-Time Progress Tracking
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Live updates during the 15-day virtual sprint - Watch teams build and compete
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Eye className="text-purple-600" />
                      What You'll See Live
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Users className="text-purple-600" />
                        <div>
                          <p className="font-medium">Team Name & Idea</p>
                          <p className="text-sm text-gray-600">Track which teams are working on which ideas</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Target className="text-blue-600" />
                        <div>
                          <p className="font-medium">Progress Milestones</p>
                          <p className="text-sm text-gray-600">Idea Selected → UI/UX Done → Backend Live → Pitch Ready</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <Star className="text-green-600" />
                        <div>
                          <p className="font-medium">Social Proof & Likes</p>
                          <p className="text-sm text-gray-600">Community engagement and public support</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Code className="text-purple-600" />
                      Live Features
                    </h3>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Real-time Updates</span>
                          <Badge className="bg-green-500">LIVE</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Progress Visualization</span>
                          <Badge className="bg-blue-500">ACTIVE</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Community Engagement</span>
                          <Badge className="bg-purple-500">ENABLED</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Expert Monitoring</span>
                          <Badge className="bg-orange-500">READY</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* User Dashboard Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">User Dashboard</h2>
          <div className="max-w-6xl mx-auto">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-blue-600 to-blue-700 text-white">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Trophy className="text-blue-200" />
                  Your Personal Command Center
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Access your team's progress, resources, and live scoreboard from one centralized dashboard
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="border-purple-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="text-purple-600" />
                        Live Scoreboard
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2 text-gray-600">
                        <li>• Real-time team rankings</li>
                        <li>• Progress milestone tracking</li>
                        <li>• Comparative analytics</li>
                        <li>• Community leaderboards</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Users className="text-blue-600" />
                        Team Management
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2 text-gray-600">
                        <li>• Member progress tracking</li>
                        <li>• Task assignment tools</li>
                        <li>• Communication channels</li>
                        <li>• File sharing & collaboration</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-green-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Award className="text-green-600" />
                        Resources & Support
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm space-y-2 text-gray-600">
                        <li>• Mentor chat access</li>
                        <li>• Learning materials</li>
                        <li>• Technical documentation</li>
                        <li>• Submission portal</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-8 bg-linear-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-center">Dashboard Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Real-Time Updates</h4>
                      <p className="text-sm text-gray-600">Live synchronization with the main scoreboard and progress tracking</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Mobile Responsive</h4>
                      <p className="text-sm text-gray-600">Access your dashboard from any device during the sprint</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 100 Initial Ideas Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">100 Curated Project Ideas</h2>
          <div className="max-w-6xl mx-auto">
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-purple-600 to-purple-700 text-white">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Lightbulb className="text-purple-200" />
                  Phase 1: The Idea Pool
                </CardTitle>
                <CardDescription className="text-purple-100">
                  December 28, 2025 - Carefully crafted product ideas spanning emerging technologies and social impact
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Idea Categories</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Zap className="text-purple-600" />
                        <div>
                          <p className="font-medium">AI & Machine Learning</p>
                          <p className="text-sm text-gray-600">Smart solutions for automation and intelligence</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Target className="text-blue-600" />
                        <div>
                          <p className="font-medium">Social Impact</p>
                          <p className="text-sm text-gray-600">Solutions addressing community challenges</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <Award className="text-green-600" />
                        <div>
                          <p className="font-medium">FinTech & Commerce</p>
                          <p className="text-sm text-gray-600">Financial technology and e-commerce innovations</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                        <Code className="text-orange-600" />
                        <div>
                          <p className="font-medium">Developer Tools</p>
                          <p className="text-sm text-gray-600">Tools and platforms for developers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4">What Each Idea Includes</h3>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span><strong>Problem Statement:</strong> Clear market need or pain point</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span><strong>Target Audience:</strong> Specific user demographics</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span><strong>Tech Stack Hints:</strong> Suggested technologies and frameworks</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span><strong>Success Metrics:</strong> How to measure product success</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span><strong>Mentor Support:</strong> Dedicated Discord channel per idea</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-linear-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-center">Selection Process</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl mb-2">🎯</div>
                      <h4 className="font-medium mb-2">Team Formation</h4>
                      <p className="text-sm text-gray-600">Register and form teams of 2-4 members</p>
                    </div>
                    <div>
                      <div className="text-2xl mb-2">📋</div>
                      <h4 className="font-medium mb-2">Idea Selection</h4>
                      <p className="text-sm text-gray-600">Choose from 100 curated ideas or propose your own</p>
                    </div>
                    <div>
                      <div className="text-2xl mb-2">🚀</div>
                      <h4 className="font-medium mb-2">Start Building</h4>
                      <p className="text-sm text-gray-600">Begin your 15-day product development journey</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 30 Advanced Ideas Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">30 Advanced Challenge Ideas</h2>
          <div className="max-w-6xl mx-auto">
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-linear-to-r from-blue-600 to-blue-700 text-white">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Trophy className="text-blue-200" />
                  Phase 2: The Genesis Gauntlet - Advanced
                </CardTitle>
                <CardDescription className="text-blue-100">
                  January 7-8, 2026 - 30 sophisticated challenges for the top teams
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Challenge Characteristics</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <TrendingUp className="text-blue-600" />
                          Version 2.0 Evolution
                        </h4>
                        <p className="text-sm text-gray-600">Logical extensions of Phase 1 ideas with advanced requirements</p>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Zap className="text-purple-600" />
                          Cutting-Edge Tech
                        </h4>
                        <p className="text-sm text-gray-600">Integration of AI, blockchain, IoT, and emerging technologies</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Target className="text-green-600" />
                          Market Validation
                        </h4>
                        <p className="text-sm text-gray-600">Real market data, user research, and business model validation</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Advanced Requirements</h3>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>Scalability Architecture:</strong> Design for 1000x user growth</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>Security Implementation:</strong> Enterprise-grade security measures</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>AI/ML Integration:</strong> Intelligent features and automation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>Business Intelligence:</strong> Analytics and insights dashboard</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>Multi-Platform:</strong> Web, mobile, and API ecosystem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span><strong>DevOps & CI/CD:</strong> Professional deployment pipeline</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-linear-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 text-center">The Pivot Challenge</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Strategic Thinking Required</h4>
                      <p className="text-sm text-gray-600">Teams must analyze their Phase 1 product and identify logical evolution paths that create Version 2.0 opportunities</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Immediate Adaptation</h4>
                      <p className="text-sm text-gray-600">Only 24 hours to plan and start implementing the advanced challenge after announcement</p>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Badge className="bg-blue-500 text-white">Forces teams to think on their feet</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-linear-to-r from-purple-600 via-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Build the Future?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join Pakistan's most ambitious product development marathon. Transform ideas into industry-ready products with expert mentorship and real-world exposure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-blue-50 px-8 py-3">
              <Link href="/register">Register for Business Innovation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3">
              <Link href="/business-portal">My Portal</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3">
              <Link href="/business-dashboard">Global Dashboard</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}