'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { supabase } from '@/lib/supabase'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts'
import {
  Users,
  Target,
  TrendingUp,
  Star,
  CheckCircle,
  Award,
  Activity,
  PieChart as PieChartIcon,
  Globe,
  BarChart3,
  Trophy,
  Lightbulb
} from 'lucide-react'

interface User {
  id: string
  email?: string
  user_metadata?: {
    full_name?: string
  }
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
  category: string
  difficulty: string
  tech_stack: string[]
}

interface ScoreboardData {
  team_id: string
  team: {
    name: string
    selected_idea: {
      title: string
      category: string
      difficulty: string
      tech_stack: string[]
      mentor_available: boolean
    } | null
  } | null
  progress_percentage: number
  milestones_completed: number
  total_milestones: number
  likes_count: number
  last_activity: string
  is_active: boolean
}

interface DashboardStats {
  totalTeams: number
  activeTeams: number
  completedProjects: number
  averageProgress: number
  totalIdeas: number
  selectedIdeas: number
  totalLikes: number
  phase1EndDate: string
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1', '#d084d0']

export default function BusinessDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [scoreboard, setScoreboard] = useState<ScoreboardEntry[]>([])
  const [stats, setStats] = useState<DashboardStats>({
    totalTeams: 0,
    activeTeams: 0,
    completedProjects: 0,
    averageProgress: 0,
    totalIdeas: 0,
    selectedIdeas: 0,
    totalLikes: 0,
    phase1EndDate: '2024-12-31'
  })
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)

        // Check user authentication
        const { data: { user: authUser } } = await supabase.auth.getUser()
        setUser(authUser)

        // Fetch scoreboard data with detailed information
        const { data: scoreboardData } = await supabase
          .from('business_innovation_scoreboard')
          .select(`
            *,
            team:business_innovation_teams(
              name,
              selected_idea:business_innovation_ideas(
                title,
                category,
                difficulty,
                tech_stack,
                mentor_available
              )
            )
          `)
          .eq('is_active', true)
          .order('progress_percentage', { ascending: false })

        const formattedScoreboard = (scoreboardData as ScoreboardData[])?.map((entry, index) => ({
          team_id: entry.team_id,
          team_name: entry.team?.name || 'Unknown Team',
          idea_title: entry.team?.selected_idea?.title || 'No idea selected',
          progress_percentage: entry.progress_percentage,
          milestones_completed: entry.milestones_completed,
          total_milestones: entry.total_milestones,
          likes_count: entry.likes_count,
          last_activity: new Date(entry.last_activity).toLocaleString(),
          rank: index + 1,
          is_active: entry.is_active,
          category: entry.team?.selected_idea?.category || 'Uncategorized',
          difficulty: entry.team?.selected_idea?.difficulty || 'Unknown',
          tech_stack: entry.team?.selected_idea?.tech_stack || []
        })) || []

        setScoreboard(formattedScoreboard)

        // Calculate stats
        const totalTeams = formattedScoreboard.length
        const activeTeams = formattedScoreboard.filter(team => team.is_active).length
        const completedProjects = formattedScoreboard.filter(team => team.progress_percentage >= 100).length
        const averageProgress = totalTeams > 0
          ? Math.round(formattedScoreboard.reduce((sum, team) => sum + team.progress_percentage, 0) / totalTeams)
          : 0
        const totalLikes = formattedScoreboard.reduce((sum, team) => sum + team.likes_count, 0)

        // Fetch ideas count
        const { count: totalIdeas } = await supabase
          .from('business_innovation_ideas')
          .select('*', { count: 'exact', head: true })

        const { count: selectedIdeas } = await supabase
          .from('business_innovation_teams')
          .select('*', { count: 'exact', head: true })
          .not('selected_idea_id', 'is', null)

        setStats({
          totalTeams,
          activeTeams,
          completedProjects,
          averageProgress,
          totalIdeas: totalIdeas || 0,
          selectedIdeas: selectedIdeas || 0,
          totalLikes,
          phase1EndDate: '2024-12-31'
        })

        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()

    // Set up real-time subscriptions
    const scoreboardSubscription = supabase
      .channel('global-scoreboard-updates')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'business_innovation_scoreboard'
      }, (payload) => {
        console.log('Global scoreboard update:', payload)
        fetchData() // Refetch data on scoreboard changes
      })
      .subscribe()

    return () => {
      scoreboardSubscription.unsubscribe()
    }
  }, [])

  // Prepare chart data
  const progressDistributionData = [
    { name: '0-25%', count: scoreboard.filter(team => team.progress_percentage < 25).length },
    { name: '25-50%', count: scoreboard.filter(team => team.progress_percentage >= 25 && team.progress_percentage < 50).length },
    { name: '50-75%', count: scoreboard.filter(team => team.progress_percentage >= 50 && team.progress_percentage < 75).length },
    { name: '75-100%', count: scoreboard.filter(team => team.progress_percentage >= 75 && team.progress_percentage < 100).length },
    { name: 'Completed', count: scoreboard.filter(team => team.progress_percentage >= 100).length }
  ]

  const categoryData = scoreboard.reduce((acc, team) => {
    const category = team.category
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
    name: category,
    value: count
  }))

  const difficultyData = [
    { name: 'Beginner', count: scoreboard.filter(team => team.difficulty === 'Beginner').length },
    { name: 'Intermediate', count: scoreboard.filter(team => team.difficulty === 'Intermediate').length },
    { name: 'Advanced', count: scoreboard.filter(team => team.difficulty === 'Advanced').length }
  ]

  const topTeamsData = scoreboard.slice(0, 10).map(team => ({
    name: team.team_name.length > 15 ? team.team_name.substring(0, 15) + '...' : team.team_name,
    progress: team.progress_percentage,
    likes: team.likes_count
  }))

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading Global Business Innovation Dashboard...</div>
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
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Global Business Innovation Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-300 border-green-400/30">
                Live Updates
              </Badge>
              {user && (
                <Link href="/business-portal">
                  <Button variant="outline" size="sm" className="text-white border-white/30 hover:bg-white/10">
                    My Portal
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Total Teams
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">{stats.totalTeams}</div>
                  <p className="text-sm text-gray-600">{stats.activeTeams} active</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Average Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">{stats.averageProgress}%</div>
                  <Progress value={stats.averageProgress} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Completed Projects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{stats.completedProjects}</div>
                  <p className="text-sm text-gray-600">out of {stats.totalTeams} teams</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Total Likes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">{stats.totalLikes}</div>
                  <p className="text-sm text-gray-600">community engagement</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="text-purple-600" />
                    Progress Distribution
                  </CardTitle>
                  <CardDescription>Teams by progress percentage ranges</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={progressDistributionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChartIcon className="text-blue-600" />
                    Project Categories
                  </CardTitle>
                  <CardDescription>Distribution of selected project categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(props: any) => `${props.name ?? ''} ${((props.percent ?? 0) * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Top Teams Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="text-yellow-600" />
                  Top Performing Teams
                </CardTitle>
                <CardDescription>Leading teams by progress and community engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scoreboard.slice(0, 5).map((team, index) => (
                    <div key={team.team_id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl font-bold text-gray-400">#{index + 1}</div>
                        <div>
                          <h3 className="font-semibold">{team.team_name}</h3>
                          <p className="text-sm text-gray-600">{team.idea_title}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-purple-600">{team.progress_percentage}%</div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Star className="w-4 h-4" />
                          {team.likes_count} likes
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Global Leaderboard</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Live Updates</span>
              </div>
            </div>

            <div className="space-y-4">
              {scoreboard.map((entry, index) => (
                <Card key={index} className={`${index < 3 ? 'ring-2 ring-yellow-500 bg-yellow-50/50' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`text-2xl font-bold ${
                          index === 0 ? 'text-yellow-600' :
                          index === 1 ? 'text-gray-400' :
                          index === 2 ? 'text-orange-600' :
                          'text-gray-400'
                        }`}>
                          #{index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{entry.team_name}</h3>
                          <p className="text-sm text-gray-600">{entry.idea_title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">{entry.category}</Badge>
                            <Badge variant={
                              entry.difficulty === 'Advanced' ? 'destructive' :
                              entry.difficulty === 'Intermediate' ? 'default' : 'secondary'
                            } className="text-xs">
                              {entry.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-purple-600">{entry.progress_percentage}%</div>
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
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {entry.tech_stack.slice(0, 3).join(', ')}
                          {entry.tech_stack.length > 3 && '...'}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="text-green-600" />
                    Top Teams Progress
                  </CardTitle>
                  <CardDescription>Progress comparison of top 10 teams</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={topTeamsData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="progress" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="text-blue-600" />
                    Difficulty Distribution
                  </CardTitle>
                  <CardDescription>Teams by project difficulty level</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={difficultyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="text-purple-600" />
                  Community Engagement
                </CardTitle>
                <CardDescription>Likes distribution across teams</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={topTeamsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="likes" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="text-green-600" />
                    Success Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {stats.totalTeams > 0 ? Math.round((stats.completedProjects / stats.totalTeams) * 100) : 0}%
                  </div>
                  <p className="text-sm text-gray-600">Teams completed their projects</p>
                  <Progress value={stats.totalTeams > 0 ? (stats.completedProjects / stats.totalTeams) * 100 : 0} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="text-yellow-600" />
                    Idea Utilization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {stats.totalIdeas > 0 ? Math.round((stats.selectedIdeas / stats.totalIdeas) * 100) : 0}%
                  </div>
                  <p className="text-sm text-gray-600">Available ideas selected by teams</p>
                  <Progress value={stats.totalIdeas > 0 ? (stats.selectedIdeas / stats.totalIdeas) * 100 : 0} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="text-blue-600" />
                    Active Participation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {stats.totalTeams > 0 ? Math.round((stats.activeTeams / stats.totalTeams) * 100) : 0}%
                  </div>
                  <p className="text-sm text-gray-600">Teams actively working</p>
                  <Progress value={stats.totalTeams > 0 ? (stats.activeTeams / stats.totalTeams) * 100 : 0} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="text-purple-600" />
                  Key Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800">Most Popular Category</h4>
                    <p className="text-blue-600">
                      {categoryChartData.length > 0
                        ? categoryChartData.reduce((prev, current) =>
                            (prev.value > current.value) ? prev : current
                          ).name
                        : 'No data available'
                      } leads with the highest team participation
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">Progress Trend</h4>
                    <p className="text-green-600">
                      {stats.averageProgress}% average progress across all teams, with {stats.completedProjects} teams fully completed
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-800">Community Engagement</h4>
                    <p className="text-purple-600">
                      {stats.totalLikes} total likes distributed across teams, averaging {stats.totalTeams > 0 ? Math.round(stats.totalLikes / stats.totalTeams) : 0} likes per team
                    </p>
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