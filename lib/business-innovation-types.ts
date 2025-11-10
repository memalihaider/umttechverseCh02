// Business Innovation Database Types
export interface BusinessInnovationSettings {
  id: string
  phase_1_start: string | null
  phase_1_end: string | null
  phase_2_start: string | null
  phase_2_end: string | null
  phase_3_start: string | null
  phase_3_end: string | null
  current_phase: number
  is_active: boolean
  max_teams_per_idea: number
  allow_idea_proposals: boolean
  created_at: string
  updated_at: string
}

export interface BusinessInnovationIdea {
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

export interface BusinessInnovationTeam {
  id: string
  name: string
  leader_id: string
  selected_idea_id?: string
  registration_id?: string
  status: 'forming' | 'active' | 'completed' | 'disqualified'
  progress_percentage: number
  current_phase: number
  pitch_video_url?: string
  prototype_url?: string
  final_submission_url?: string
  mentor_feedback?: string
  judge_scores?: any
  disqualified_reason?: string
  created_at: string
  updated_at: string
}

export interface BusinessInnovationTeamMember {
  id: string
  team_id: string
  user_id: string
  role: 'leader' | 'member'
  joined_at: string
}

export interface BusinessInnovationMentor {
  id: string
  user_id: string
  expertise_areas: string[]
  availability_status: 'available' | 'busy' | 'unavailable'
  max_teams: number
  current_teams: number
  rating: number
  total_reviews: number
  created_at: string
  updated_at: string
}

export interface BusinessInnovationScoreboard {
  id: string
  team_id: string
  phase: number
  score: number
  criteria_breakdown: any
  judge_id?: string
  feedback?: string
  created_at: string
}