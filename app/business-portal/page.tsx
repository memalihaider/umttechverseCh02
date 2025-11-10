'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { supabase } from '@/lib/supabase'
import {
  Trophy,
  Users,
  Target,
  TrendingUp,
  Lightbulb,
  Code,
  MessageCircle,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Star,
  Zap,
  Award,
  BarChart3
} from 'lucide-react'

interface Team {
  id: string
  name: string
  leader_id: string
  selected_idea_id?: string
  registration_id?: number
  status: 'forming' | 'active' | 'completed' | 'disqualified'
  progress_percentage: number
  current_phase: number
  total_likes: number
  is_eligible_for_phase2: boolean
  created_at: string
  updated_at: string
  selected_idea?: {
    id: string
    title: string
    category: string
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
    tech_stack: string[]
    mentor_available: boolean
  }
  members?: Array<{
    id: string
    user_id: string
    role: 'leader' | 'member'
    joined_at: string
    user?: {
      full_name: string
    }
  }>
}

interface Idea {
  id: string
  title: string
  description: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  tech_stack: string[]
  problem_statement?: string
  target_audience?: string
  success_metrics?: string
  mentor_id?: string
  mentor_available: boolean
  is_active: boolean
  max_teams: number
  current_teams: number
  likes_count: number
  created_at: string
  updated_at: string
}

interface ScoreboardEntry {
  team_id: string
  team_name: string
  idea_title: string
  progress_percentage: number
  milestones_completed: number
  total_milestones: number
  likes_count: number
  last_activity: string
  rank: number
  is_active: boolean
}

export default function BusinessPortalPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState<any>(null)
  const [team, setTeam] = useState<Team | null>(null)
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [scoreboard, setScoreboard] = useState<ScoreboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedIdea, setSelectedIdea] = useState<string | null>(null)
  const selectIdea = async (ideaId: string) => {
    if (!team) return

    try {
      const { error } = await (supabase as any)
        .from('business_innovation_teams')
        .update({ selected_idea_id: ideaId })
        .eq('id', team.id)

      if (error) throw error

      // Update local state
      const selectedIdea = ideas.find(i => i.id === ideaId)
      setTeam(prev => prev ? {
        ...prev,
        selected_idea_id: ideaId,
        selected_idea: selectedIdea
      } : null)

      setSelectedIdea(ideaId)
    } catch (error) {
      console.error('Error selecting idea:', error)
    }
  }

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)

        // Check user authentication
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (!authUser) {
          window.location.href = '/auth/signin'
          return
        }

        setUser(authUser)

        // Check if user is enrolled in Business Innovation (optional for viewing ideas)
        const { data: registration } = await supabase
          .from('registrations')
          .select(`
            *,
            modules:modules(*)
          `)
          .eq('user_id', authUser.id)
          .eq('status', 'approved')
          .single()

        const isEnrolledInBusinessInnovation = registration &&
          (registration as any).modules?.title?.toLowerCase().includes('business innovation')

        setUser({...authUser, isEnrolledInBusinessInnovation})

        // Fetch user's team
        const { data: userTeam } = await supabase
          .from('business_innovation_teams')
          .select(`
            *,
            selected_idea:business_innovation_ideas(*),
            members:business_innovation_team_members(
              id,
              user_id,
              role,
              joined_at,
              user:users(full_name)
            )
          `)
          .or(`leader_id.eq.${authUser.id},members.user_id.eq.${authUser.id}`)
          .single()

        if (userTeam) {
          setTeam(userTeam as Team)
          setSelectedIdea((userTeam as Team).selected_idea_id || null)
        }

        // Fetch available ideas
        const { data: availableIdeas } = await supabase
          .from('business_innovation_ideas')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })

        setIdeas(availableIdeas || [])

        // Fetch scoreboard data
        const { data: scoreboardData } = await supabase
          .from('business_innovation_scoreboard')
          .select(`
            *,
            team:business_innovation_teams(
              name,
              selected_idea:business_innovation_ideas(title)
            )
          `)
          .eq('is_active', true)
          .order('progress_percentage', { ascending: false })

        const formattedScoreboard = (scoreboardData as any[])?.map((entry, index) => ({
          team_id: entry.team_id,
          team_name: entry.team?.name || 'Unknown Team',
          idea_title: entry.team?.selected_idea?.title || 'No idea selected',
          progress_percentage: entry.progress_percentage,
          milestones_completed: entry.milestones_completed,
          total_milestones: entry.total_milestones,
          likes_count: entry.likes_count,
          last_activity: new Date(entry.last_activity).toLocaleString(),
          rank: index + 1,
          is_active: entry.is_active
        })) || []

        setScoreboard(formattedScoreboard)

        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()

    // Set up real-time subscriptions
    const teamSubscription = supabase
      .channel('team-updates')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'business_innovation_teams'
      }, (payload) => {
        console.log('Team update:', payload)
        fetchData() // Refetch data on team changes
      })
      .subscribe()

    const scoreboardSubscription = supabase
      .channel('scoreboard-updates')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'business_innovation_scoreboard'
      }, (payload) => {
        console.log('Scoreboard update:', payload)
        fetchData() // Refetch data on scoreboard changes
      })
      .subscribe()

    return () => {
      teamSubscription.unsubscribe()
      scoreboardSubscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading Business Innovation Portal...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>Please sign in to access the Business Innovation Portal</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/auth/signin">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/business-innovation" className="text-white hover:text-purple-300">
                ← Back to Business Innovation
              </Link>
              <div className="h-6 w-px bg-white/30" />
              <h1 className="text-xl font-bold text-white">Business Innovation Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-300 border-green-400/30">
                Phase 1 Active
              </Badge>
              <Avatar className="w-8 h-8">
                <AvatarImage src="" />
                <AvatarFallback>
                  {user.user_metadata?.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="ideas">Idea Pool</TabsTrigger>
            <TabsTrigger value="team">My Team</TabsTrigger>
            <TabsTrigger value="scoreboard">Live Scoreboard</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {!user.isEnrolledInBusinessInnovation ? (
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Trophy className="text-purple-600 w-6 h-6" />
                    <h3 className="font-semibold text-purple-800">Welcome to Business Innovation</h3>
                  </div>
                  <p className="text-purple-700 mb-4">
                    Explore the idea pool and see what innovative projects are available. Register to form a team and start building!
                  </p>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-100">
                      <Link href="/register">Register Now</Link>
                    </Button>
                    <Button asChild variant="outline" onClick={() => setActiveTab('ideas')}>
                      <span>Browse Ideas</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Team Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-purple-600">{team?.progress_percentage || 0}%</div>
                      <Progress value={team?.progress_percentage || 0} className="mt-2" />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Current Rank</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-600">#3</div>
                      <p className="text-sm text-gray-600">Out of 45 teams</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Days Remaining</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-green-600">12</div>
                      <p className="text-sm text-gray-600">Until Phase 1 ends</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Mentor Messages</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-orange-600">5</div>
                      <p className="text-sm text-gray-600">Unread messages</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="text-purple-600" />
                        Current Project
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <h3 className="font-semibold text-lg mb-2">{team?.selected_idea?.title || 'No idea selected'}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Milestones Completed:</span>
                          <span>{Math.floor((team?.progress_percentage || 0) / 15)}/7</span>
                        </div>
                        <Progress value={team?.progress_percentage || 0} />
                        <div className="flex flex-wrap gap-1 mt-3">
                          {team?.selected_idea?.tech_stack.slice(0, 4).map((tech) => (
                            <Badge key={tech} variant="outline">{tech}</Badge>
                          ))}
                          {(team?.selected_idea?.tech_stack.length || 0) > 4 && (
                            <Badge variant="outline">+{(team?.selected_idea?.tech_stack.length || 0) - 4}</Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="text-blue-600" />
                        Upcoming Deadlines
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">Testing Phase</p>
                            <p className="text-sm text-gray-600">Due in 3 days</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">Deployment Ready</p>
                            <p className="text-sm text-gray-600">Due in 7 days</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div>
                            <p className="font-medium">Final Submission</p>
                            <p className="text-sm text-gray-600">Due in 12 days</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </TabsContent>

          {/* Ideas Pool Tab */}
          <TabsContent value="ideas" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Idea Pool ({ideas.length} Available)</h2>
              <div className="flex gap-2">
                {!user.isEnrolledInBusinessInnovation && (
                  <Badge className="bg-orange-500/20 text-orange-300 border-orange-400/30">
                    Registration Required to Select Ideas
                  </Badge>
                )}
                <Badge className="bg-green-500/20 text-green-300">Phase 1 Active</Badge>
              </div>
            </div>

            {!user.isEnrolledInBusinessInnovation && (
              <Card className="bg-orange-50 border-orange-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lightbulb className="text-orange-600 w-6 h-6" />
                    <h3 className="font-semibold text-orange-800">Registration Required</h3>
                  </div>
                  <p className="text-orange-700 mb-4">
                    To participate in Business Innovation and select ideas for your team, you need to register for the Business Innovation module.
                  </p>
                  <Button asChild variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100">
                    <Link href="/register">Register Now</Link>
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ideas.map((idea) => (
                <Card key={idea.id} className={`hover:shadow-lg transition-shadow ${
                  selectedIdea === idea.id ? 'ring-2 ring-purple-500' : ''
                }`}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{idea.title}</CardTitle>
                        <CardDescription>{idea.category}</CardDescription>
                      </div>
                      <Badge variant={idea.difficulty === 'Advanced' ? 'destructive' :
                                    idea.difficulty === 'Intermediate' ? 'default' : 'secondary'}>
                        {idea.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{idea.description}</p>

                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium mb-1">Tech Stack:</p>
                        <div className="flex flex-wrap gap-1">
                          {idea.tech_stack.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {idea.current_teams}/{idea.max_teams} teams working
                        </span>
                        {idea.mentor_available && (
                          <Badge className="bg-green-500/20 text-green-300">
                            Mentor Available
                          </Badge>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant={selectedIdea === idea.id ? "default" : "outline"}
                          size="sm"
                          className="flex-1"
                          onClick={() => selectIdea(idea.id)}
                          disabled={!team || !user.isEnrolledInBusinessInnovation}
                        >
                          {selectedIdea === idea.id ? 'Selected' : 'Select Idea'}
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Team Tab */}
          <TabsContent value="team" className="space-y-6">
            {!user.isEnrolledInBusinessInnovation ? (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="text-blue-600 w-6 h-6" />
                    <h3 className="font-semibold text-blue-800">Team Participation</h3>
                  </div>
                  <p className="text-blue-700 mb-4">
                    To form a team and participate in Business Innovation, you need to register for the Business Innovation module.
                  </p>
                  <Button asChild className="border-blue-300 text-blue-700 hover:bg-blue-100">
                    <Link href="/register">Register Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : !team ? (
              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="text-gray-600 w-6 h-6" />
                    <h3 className="font-semibold text-gray-800">No Team Found</h3>
                  </div>
                  <p className="text-gray-700 mb-4">
                    You haven't formed a team yet. Teams are automatically created when you register for Business Innovation.
                  </p>
                  <Button asChild variant="outline">
                    <Link href="/register">Register to Join</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="text-purple-600" />
                    {team?.name}
                  </CardTitle>
                  <CardDescription>Team of {team?.members?.length || 0} members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {team?.members?.map((member, index) => (
                      <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>{member.user?.full_name?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.user?.full_name || 'Unknown'}</p>
                          <p className="text-sm text-gray-600 capitalize">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold mb-4">Team Progress</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Overall Progress</span>
                        <span>{team?.progress_percentage}%</span>
                      </div>
                      <Progress value={team?.progress_percentage || 0} />

                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">{Math.floor((team?.progress_percentage || 0) / 15)}</div>
                          <div className="text-sm text-gray-600">Tasks Completed</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{Math.floor((Date.now() - new Date(team?.created_at || Date.now()).getTime()) / (1000 * 60 * 60 * 24))}</div>
                          <div className="text-sm text-gray-600">Days Active</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Live Scoreboard Tab */}
          <TabsContent value="scoreboard" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Live Scoreboard</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Live Updates</span>
              </div>
            </div>

            <div className="space-y-4">
              {scoreboard.map((entry, index) => (
                <Card key={index} className={`${
                  entry.team_name === team?.name ? 'ring-2 ring-purple-500 bg-purple-50/50' : ''
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl font-bold text-gray-400">#{index + 1}</div>
                        <div>
                          <h3 className="font-semibold text-lg">{entry.team_name}</h3>
                          <p className="text-sm text-gray-600">{entry.idea_title}</p>
                        </div>
                      </div>
                      <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">{entry.progress_percentage}%</div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Star className="w-4 h-4" />
                        {entry.likes_count} likes
                      </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Milestones:</span>
                        <span>{entry.milestones_completed}/{entry.total_milestones} completed</span>
                      </div>
                      <Progress value={(entry.milestones_completed / entry.total_milestones) * 100} />

                      <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>Last updated: {entry.last_activity}</span>
                        {entry.team_id === team?.id && (
                          <Badge className="bg-purple-500">Your Team</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <h2 className="text-2xl font-bold">Technical Support & Resources</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="text-blue-600" />
                    Mentor Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="font-medium">AI & ML Mentor</p>
                      <p className="text-sm text-gray-600">Available for {team?.selected_idea?.title || 'your'} project</p>
                      <Button size="sm" className="mt-2">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Start Chat
                      </Button>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium">Technical Advisor</p>
                      <p className="text-sm text-gray-600">General development questions</p>
                      <Button size="sm" variant="outline" className="mt-2">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Ask Question
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="text-purple-600" />
                    Learning Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <p className="font-medium">React Best Practices</p>
                      <p className="text-sm text-gray-600">Frontend development guide</p>
                      <Button size="sm" variant="outline" className="mt-2">
                        View Guide
                      </Button>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="font-medium">API Design Patterns</p>
                      <p className="text-sm text-gray-600">Backend architecture tips</p>
                      <Button size="sm" variant="outline" className="mt-2">
                        View Guide
                      </Button>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="font-medium">Deployment Checklist</p>
                      <p className="text-sm text-gray-600">Production readiness guide</p>
                      <Button size="sm" variant="outline" className="mt-2">
                        View Guide
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="text-green-600" />
                  Progress Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">85%</div>
                    <div className="text-sm text-gray-600">Code Quality Score</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">92%</div>
                    <div className="text-sm text-gray-600">On-time Delivery</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">78%</div>
                    <div className="text-sm text-gray-600">Innovation Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}