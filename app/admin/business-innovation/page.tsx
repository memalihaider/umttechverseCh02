'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { supabase } from '@/lib/supabase'
import { Calendar, Users, Target, TrendingUp, Settings, Lightbulb, Trophy, BarChart3, Plus, Edit, Trash2, Save, X } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/lib/auth-context'

import { BusinessInnovationSettings, BusinessInnovationIdea, BusinessInnovationTeam } from '@/lib/business-innovation-types'

interface Team {
  id: string
  name: string
  leader_name: string
  selected_idea_title?: string
  progress_percentage: number
  status: string
  members_count: number
  current_phase: number
}

export default function BusinessInnovationAdminPage() {
  const { user, profile, loading: authLoading } = useAuth()

  const [activeTab, setActiveTab] = useState('overview')
  const [settings, setSettings] = useState<BusinessInnovationSettings | null>(null)
  const [ideas, setIdeas] = useState<BusinessInnovationIdea[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [editingSettings, setEditingSettings] = useState(false)
  const [newIdea, setNewIdea] = useState<Partial<BusinessInnovationIdea>>({
    title: '',
    description: '',
    category: '',
    difficulty: 'Intermediate',
    tech_stack: [],
    mentor_available: true,
    max_teams: 5
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)

      // Fetch settings
      const { data: settingsData, error: settingsError } = await (supabase as any)
        .from('business_innovation_settings')
        .select('*')
        .single()

      if (settingsData && !settingsError) {
        setSettings(settingsData)
      } else {
        console.warn('No settings found or error fetching settings:', settingsError)
        // Set default settings if none exist
        setSettings({
          id: '',
          phase_1_start: null,
          phase_1_end: null,
          phase_2_start: null,
          phase_2_end: null,
          phase_3_start: null,
          phase_3_end: null,
          current_phase: 0,
          is_active: false,
          max_teams_per_idea: 5,
          allow_idea_proposals: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
      }

      // Fetch ideas
      const { data: ideasData } = await (supabase as any)
        .from('business_innovation_ideas')
        .select('*')
        .order('created_at', { ascending: false })

      setIdeas(ideasData || [])

      // Fetch teams with member count
      const { data: teamsData } = await (supabase as any)
        .from('business_innovation_teams')
        .select(`
          *,
          leader:users!leader_id(full_name),
          selected_idea:business_innovation_ideas(title),
          team_members(count)
        `)
        .order('created_at', { ascending: false })

      const formattedTeams = (teamsData as any[])?.map(team => ({
        id: team.id,
        name: team.name,
        leader_name: (team as any).leader?.full_name || 'Unknown',
        selected_idea_title: (team as any).selected_idea?.title,
        progress_percentage: team.progress_percentage,
        status: team.status,
        members_count: (team as any).team_members?.[0]?.count || 0,
        current_phase: team.current_phase
      })) || []

      setTeams(formattedTeams)

    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const updateSettings = async (newSettings: Partial<BusinessInnovationSettings>) => {
    try {
      let result;

      if (settings?.id) {
        // Update existing settings
        result = await (supabase as any)
          .from('business_innovation_settings')
          .update(newSettings)
          .eq('id', settings.id)
      } else {
        // Insert new settings
        result = await (supabase as any)
          .from('business_innovation_settings')
          .insert([newSettings])
      }

      if (result.error) throw result.error

      // Refresh data to get the updated settings
      await fetchData()
      toast.success('Settings updated successfully')
      setEditingSettings(false)
    } catch (error) {
      console.error('Error updating settings:', error)
      toast.error('Failed to update settings')
    }
  }

  const createIdea = async () => {
    try {
      const ideaData = {
        title: newIdea.title!,
        description: newIdea.description!,
        category: newIdea.category!,
        difficulty: newIdea.difficulty!,
        tech_stack: newIdea.tech_stack!,
        mentor_available: newIdea.mentor_available!,
        max_teams: newIdea.max_teams!,
        is_active: true
      }

      console.log('Attempting to create idea with data:', ideaData)

      const { data, error } = await (supabase as any)
        .from('business_innovation_ideas')
        .insert([ideaData])
        .select()

      console.log('Supabase response:', { data, error })

      if (error) {
        console.error('Supabase error details:', error)
        throw error
      }

      console.log('Idea created successfully:', data)

      toast.success('Idea created successfully')
      setNewIdea({
        title: '',
        description: '',
        category: '',
        difficulty: 'Intermediate',
        tech_stack: [],
        mentor_available: true,
        max_teams: 5
      })
      fetchData()
    } catch (error) {
      console.error('Error creating idea:', error)
      console.error('Error type:', typeof error)
      console.error('Error keys:', error ? Object.keys(error) : 'No error object')

      // Show more detailed error message
      let errorMessage = 'Failed to create idea'
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage += `: ${error.message}`
      } else if (error && typeof error === 'object' && 'details' in error) {
        errorMessage += `: ${error.details}`
      } else if (error) {
        errorMessage += `: ${JSON.stringify(error)}`
      }

      toast.error(errorMessage)
    }
  }

  const toggleIdeaStatus = async (ideaId: string, isActive: boolean) => {
    try {
      const { error } = await (supabase as any)
        .from('business_innovation_ideas')
        .update({ is_active: isActive })
        .eq('id', ideaId)

      if (error) throw error

      toast.success(`Idea ${isActive ? 'activated' : 'deactivated'}`)
      fetchData()
    } catch (error) {
      console.error('Error updating idea:', error)
      toast.error('Failed to update idea')
    }
  }

  const getPhaseName = (phase: number) => {
    switch (phase) {
      case 0: return 'Pre-Launch'
      case 1: return 'Phase 1: Virtual Sprint'
      case 2: return 'Phase 2: Expert Filter'
      case 3: return 'Phase 3: Grand Finale'
      case 4: return 'Completed'
      default: return 'Unknown'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'forming': return 'bg-yellow-500'
      case 'active': return 'bg-green-500'
      case 'completed': return 'bg-blue-500'
      case 'disqualified': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  // Authentication check
  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!user || (profile?.role !== 'admin' && user.user_metadata?.role !== 'admin' && user.app_metadata?.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg mb-2">Access denied</div>
          <div className="text-gray-600">Admin privileges required to access this page.</div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading Business Innovation Admin...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Innovation Admin</h1>
        <p className="text-gray-600">Manage the Business Innovation competition module</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="ideas">Ideas</TabsTrigger>
          <TabsTrigger value="create-idea">Create Idea</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Current Phase</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {getPhaseName(settings?.current_phase || 0)}
                </div>
                <p className="text-sm text-gray-600">
                  {settings?.is_active ? 'Active' : 'Inactive'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Teams</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{teams.length}</div>
                <p className="text-sm text-gray-600">Registered teams</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Active Ideas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {ideas.filter(i => i.is_active).length}
                </div>
                <p className="text-sm text-gray-600">Out of {ideas.length} total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Avg Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {teams.length > 0 ? Math.round(teams.reduce((sum, team) => sum + team.progress_percentage, 0) / teams.length) : 0}%
                </div>
                <p className="text-sm text-gray-600">Team completion</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Phase Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${settings?.current_phase === 1 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <p className="font-medium">Phase 1: Virtual Sprint</p>
                      <p className="text-sm text-gray-600">
                        {settings?.phase_1_start ? new Date(settings.phase_1_start).toLocaleDateString() : 'Not set'} -
                        {settings?.phase_1_end ? new Date(settings.phase_1_end).toLocaleDateString() : 'Not set'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${settings?.current_phase === 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <p className="font-medium">Phase 2: Expert Filter</p>
                      <p className="text-sm text-gray-600">
                        {settings?.phase_2_start ? new Date(settings.phase_2_start).toLocaleDateString() : 'Not set'} -
                        {settings?.phase_2_end ? new Date(settings.phase_2_end).toLocaleDateString() : 'Not set'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${settings?.current_phase === 3 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div>
                      <p className="font-medium">Phase 3: Grand Finale</p>
                      <p className="text-sm text-gray-600">
                        {settings?.phase_3_start ? new Date(settings.phase_3_start).toLocaleDateString() : 'Not set'} -
                        {settings?.phase_3_end ? new Date(settings.phase_3_end).toLocaleDateString() : 'Not set'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    className="w-full"
                    onClick={() => updateSettings({ is_active: !settings?.is_active })}
                    variant={settings?.is_active ? "destructive" : "default"}
                  >
                    {settings?.is_active ? 'Deactivate' : 'Activate'} Module
                  </Button>
                  <Button
                    className="w-full"
                    variant="outline"
                    onClick={() => setActiveTab('settings')}
                  >
                    Configure Phases
                  </Button>
                  <Button
                    className="w-full"
                    variant="outline"
                    onClick={() => setActiveTab('ideas')}
                  >
                    Manage Ideas
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Module Settings</CardTitle>
                  <CardDescription>Configure phases, timing, and module parameters</CardDescription>
                </div>
                <Button
                  onClick={() => setEditingSettings(!editingSettings)}
                  variant={editingSettings ? "outline" : "default"}
                >
                  {editingSettings ? <X className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                  {editingSettings ? 'Cancel' : 'Edit Settings'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Phase 1: Virtual Sprint</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phase1-start">Start Date</Label>
                      <Input
                        id="phase1-start"
                        type="datetime-local"
                        value={settings?.phase_1_start ? new Date(settings.phase_1_start).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_1_start: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phase1-end">End Date</Label>
                      <Input
                        id="phase1-end"
                        type="datetime-local"
                        value={settings?.phase_1_end ? new Date(settings.phase_1_end).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_1_end: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Phase 2: Expert Filter</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phase2-start">Start Date</Label>
                      <Input
                        id="phase2-start"
                        type="datetime-local"
                        value={settings?.phase_2_start ? new Date(settings.phase_2_start).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_2_start: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phase2-end">End Date</Label>
                      <Input
                        id="phase2-end"
                        type="datetime-local"
                        value={settings?.phase_2_end ? new Date(settings.phase_2_end).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_2_end: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Phase 3: Grand Finale</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phase3-start">Start Date</Label>
                      <Input
                        id="phase3-start"
                        type="datetime-local"
                        value={settings?.phase_3_start ? new Date(settings.phase_3_start).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_3_start: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phase3-end">End Date</Label>
                      <Input
                        id="phase3-end"
                        type="datetime-local"
                        value={settings?.phase_3_end ? new Date(settings.phase_3_end).toISOString().slice(0, 16) : ''}
                        onChange={(e) => settings && setSettings({...settings, phase_3_end: e.target.value})}
                        disabled={!editingSettings}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">General Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="is-active">Module Active</Label>
                      <Switch
                        id="is-active"
                        checked={settings?.is_active || false}
                        onCheckedChange={(checked: boolean) => settings && setSettings({...settings, is_active: checked})}
                        disabled={!editingSettings}
                      />
                    </div>
                    <div>
                      <Label htmlFor="max-teams">Max Teams per Idea</Label>
                      <Input
                        id="max-teams"
                        type="number"
                        value={settings?.max_teams_per_idea || 5}
                        onChange={(e) => settings && setSettings({...settings, max_teams_per_idea: parseInt(e.target.value)})}
                        disabled={!editingSettings}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="allow-proposals">Allow Idea Proposals</Label>
                      <Switch
                        id="allow-proposals"
                        checked={settings?.allow_idea_proposals || false}
                        onCheckedChange={(checked: boolean) => settings && setSettings({...settings, allow_idea_proposals: checked})}
                        disabled={!editingSettings}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {editingSettings && (
                <div className="flex justify-end gap-4">
                  <Button variant="outline" onClick={() => setEditingSettings(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => updateSettings(settings!)}>
                    Save Changes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ideas Tab */}
        <TabsContent value="ideas" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Manage Ideas</h2>
            <Button onClick={() => setActiveTab('create-idea')}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Idea
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <Card key={idea.id} className={!idea.is_active ? 'opacity-60' : ''}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{idea.title}</CardTitle>
                    <Badge variant={idea.difficulty === 'Advanced' ? 'destructive' :
                                  idea.difficulty === 'Intermediate' ? 'default' : 'secondary'}>
                      {idea.difficulty}
                    </Badge>
                  </div>
                  <CardDescription>{idea.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 line-clamp-3">{idea.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex flex-wrap gap-1">
                      {idea.tech_stack.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {idea.tech_stack.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{idea.tech_stack.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                    <span>{idea.current_teams}/{idea.max_teams} teams</span>
                    <span>{idea.likes_count} likes</span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={idea.is_active ? "destructive" : "default"}
                      onClick={() => toggleIdeaStatus(idea.id, !idea.is_active)}
                    >
                      {idea.is_active ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Create Idea Tab */}
        <TabsContent value="create-idea" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Idea</CardTitle>
              <CardDescription>Add a new business innovation idea for teams to work on</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="idea-title">Title</Label>
                    <Input
                      id="idea-title"
                      value={newIdea.title}
                      onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
                      placeholder="Enter idea title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="idea-category">Category</Label>
                    <Select value={newIdea.category} onValueChange={(value) => setNewIdea({...newIdea, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FinTech">FinTech</SelectItem>
                        <SelectItem value="HealthTech">HealthTech</SelectItem>
                        <SelectItem value="EdTech">EdTech</SelectItem>
                        <SelectItem value="AgriTech">AgriTech</SelectItem>
                        <SelectItem value="E-commerce">E-commerce</SelectItem>
                        <SelectItem value="Logistics">Logistics</SelectItem>
                        <SelectItem value="Sustainability">Sustainability</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="idea-difficulty">Difficulty Level</Label>
                    <Select value={newIdea.difficulty} onValueChange={(value) => setNewIdea({...newIdea, difficulty: value as 'Beginner' | 'Intermediate' | 'Advanced'})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="max-teams">Maximum Teams</Label>
                    <Input
                      id="max-teams"
                      type="number"
                      value={newIdea.max_teams}
                      onChange={(e) => setNewIdea({...newIdea, max_teams: parseInt(e.target.value)})}
                      min="1"
                      max="10"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="idea-description">Description</Label>
                    <Textarea
                      id="idea-description"
                      value={newIdea.description}
                      onChange={(e) => setNewIdea({...newIdea, description: e.target.value})}
                      placeholder="Describe the business idea, its impact, and requirements"
                      rows={6}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tech-stack">Technology Stack (comma-separated)</Label>
                    <Input
                      id="tech-stack"
                      value={(newIdea.tech_stack || []).join(', ')}
                      onChange={(e) => setNewIdea({...newIdea, tech_stack: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                      placeholder="React, Node.js, Python, AI/ML, etc."
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="mentor-available"
                      checked={newIdea.mentor_available}
                      onCheckedChange={(checked: boolean) => setNewIdea({...newIdea, mentor_available: checked})}
                    />
                    <Label htmlFor="mentor-available">Mentor Available</Label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={() => setActiveTab('ideas')}>
                  Cancel
                </Button>
                <Button onClick={createIdea} disabled={!newIdea.title || !newIdea.description || !newIdea.category}>
                  Create Idea
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="teams" className="space-y-6">
          <h2 className="text-2xl font-bold">Team Management</h2>

          <div className="space-y-4">
            {teams.map((team) => (
              <Card key={team.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{team.name}</h3>
                      <p className="text-gray-600">Led by {team.leader_name}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(team.status)} text-white`}>
                        {team.status}
                      </Badge>
                      <p className="text-sm text-gray-600 mt-1">
                        Phase {team.current_phase}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Members</p>
                      <p className="font-semibold">{team.members_count}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Progress</p>
                      <p className="font-semibold">{team.progress_percentage}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Selected Idea</p>
                      <p className="font-semibold text-sm">
                        {team.selected_idea_title || 'Not selected'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phase 2 Eligible</p>
                      <Badge variant={team.progress_percentage >= 70 ? "default" : "secondary"}>
                        {team.progress_percentage >= 70 ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Manage Members
                    </Button>
                    <Button size="sm" variant="outline">
                      Update Progress
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <h2 className="text-2xl font-bold">Competition Analytics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="text-blue-600" />
                  Participation Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Registrations</span>
                    <span className="font-semibold">{teams.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Teams</span>
                    <span className="font-semibold">
                      {teams.filter(t => t.status === 'active').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ideas Selected</span>
                    <span className="font-semibold">
                      {teams.filter(t => t.selected_idea_title).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="text-green-600" />
                  Progress Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Avg Progress</span>
                    <span className="font-semibold">
                      {teams.length > 0 ? Math.round(teams.reduce((sum, team) => sum + team.progress_percentage, 0) / teams.length) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed Teams</span>
                    <span className="font-semibold">
                      {teams.filter(t => t.progress_percentage === 100).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phase 2 Eligible</span>
                    <span className="font-semibold">
                      {teams.filter(t => t.progress_percentage >= 70).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="text-purple-600" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {teams
                    .sort((a, b) => b.progress_percentage - a.progress_percentage)
                    .slice(0, 3)
                    .map((team, index) => (
                      <div key={team.id} className="flex justify-between items-center">
                        <span className="text-sm">
                          {index + 1}. {team.name}
                        </span>
                        <span className="font-semibold">{team.progress_percentage}%</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}