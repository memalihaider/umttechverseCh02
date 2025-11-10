-- Business Innovation Module Schema
-- This schema supports the complete Business Innovation competition system

-- Business Innovation Settings (admin customizable)
CREATE TABLE IF NOT EXISTS business_innovation_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  phase_1_start TIMESTAMP WITH TIME ZONE,
  phase_1_end TIMESTAMP WITH TIME ZONE,
  phase_2_start TIMESTAMP WITH TIME ZONE,
  phase_2_end TIMESTAMP WITH TIME ZONE,
  phase_3_start TIMESTAMP WITH TIME ZONE,
  phase_3_end TIMESTAMP WITH TIME ZONE,
  current_phase INTEGER DEFAULT 0, -- 0=pre-launch, 1=phase1, 2=phase2, 3=phase3, 4=completed
  is_active BOOLEAN DEFAULT false,
  max_teams_per_idea INTEGER DEFAULT 5,
  allow_idea_proposals BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Business Innovation Ideas Pool
CREATE TABLE IF NOT EXISTS business_innovation_ideas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  tech_stack TEXT[] DEFAULT '{}',
  problem_statement TEXT,
  target_audience TEXT,
  success_metrics TEXT,
  mentor_id UUID REFERENCES auth.users(id),
  mentor_available BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  max_teams INTEGER DEFAULT 5,
  current_teams INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Business Innovation Teams
CREATE TABLE IF NOT EXISTS business_innovation_teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  leader_id UUID REFERENCES auth.users(id) NOT NULL,
  selected_idea_id UUID REFERENCES business_innovation_ideas(id),
  registration_id INTEGER REFERENCES registrations(id),
  status TEXT DEFAULT 'forming' CHECK (status IN ('forming', 'active', 'completed', 'disqualified')),
  progress_percentage INTEGER DEFAULT 0,
  current_phase INTEGER DEFAULT 1,
  total_likes INTEGER DEFAULT 0,
  is_eligible_for_phase2 BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Team Members
CREATE TABLE IF NOT EXISTS business_innovation_team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES business_innovation_teams(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  role TEXT DEFAULT 'member' CHECK (role IN ('leader', 'member')),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(team_id, user_id)
);

-- Phase 1 Submissions
CREATE TABLE IF NOT EXISTS business_innovation_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES business_innovation_teams(id) NOT NULL,
  phase INTEGER NOT NULL DEFAULT 1,
  project_url TEXT,
  demo_video_url TEXT,
  documentation_url TEXT,
  repository_url TEXT,
  submission_data JSONB DEFAULT '{}',
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_notes TEXT,
  reviewed_by UUID REFERENCES auth.users(id),
  reviewed_at TIMESTAMP WITH TIME ZONE
);

-- Live Scoreboard
CREATE TABLE IF NOT EXISTS business_innovation_scoreboard (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES business_innovation_teams(id) NOT NULL,
  phase INTEGER NOT NULL,
  progress_percentage INTEGER DEFAULT 0,
  milestones_completed INTEGER DEFAULT 0,
  total_milestones INTEGER DEFAULT 7,
  likes_count INTEGER DEFAULT 0,
  last_activity TIMESTAMP WITH TIME ZONE DEFAULT now(),
  rank INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(team_id, phase)
);

-- Mentor Assignments
CREATE TABLE IF NOT EXISTS business_innovation_mentors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  idea_id UUID REFERENCES business_innovation_ideas(id),
  specialization TEXT[],
  is_active BOOLEAN DEFAULT true,
  max_teams INTEGER DEFAULT 3,
  current_teams INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Phase 2 Advanced Ideas (Genesis Gauntlet)
CREATE TABLE IF NOT EXISTS business_innovation_advanced_ideas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  original_idea_id UUID REFERENCES business_innovation_ideas(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  advanced_requirements TEXT[],
  tech_stack TEXT[] DEFAULT '{}',
  difficulty TEXT DEFAULT 'Advanced',
  time_limit_hours INTEGER DEFAULT 24,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Team Likes/Social Proof
CREATE TABLE IF NOT EXISTS business_innovation_likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES business_innovation_teams(id) NOT NULL,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  phase INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(team_id, user_id, phase)
);

-- Activity Log for Real-time Updates
CREATE TABLE IF NOT EXISTS business_innovation_activity_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES business_innovation_teams(id),
  user_id UUID REFERENCES auth.users(id),
  activity_type TEXT NOT NULL, -- 'idea_selected', 'milestone_completed', 'submission_made', etc.
  activity_data JSONB DEFAULT '{}',
  phase INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Admin Announcements
CREATE TABLE IF NOT EXISTS business_innovation_announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  target_phase INTEGER, -- null for all phases
  is_active BOOLEAN DEFAULT true,
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- RLS Policies
ALTER TABLE business_innovation_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_scoreboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_advanced_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_innovation_announcements ENABLE ROW LEVEL SECURITY;

-- Settings: Only admins can modify
CREATE POLICY "Admins can manage business innovation settings" ON business_innovation_settings
  FOR ALL USING (auth.role() = 'service_role');

-- Ideas: Public read, admin write
CREATE POLICY "Public can view active ideas" ON business_innovation_ideas
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage ideas" ON business_innovation_ideas
  FOR ALL USING (
    auth.role() = 'service_role' OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Teams: Team members and admins can access
CREATE POLICY "Team members can view their team" ON business_innovation_teams
  FOR SELECT USING (
    leader_id = auth.uid() OR
    EXISTS (SELECT 1 FROM business_innovation_team_members WHERE team_id = business_innovation_teams.id AND user_id = auth.uid())
  );

CREATE POLICY "Admins can manage teams" ON business_innovation_teams
  FOR ALL USING (auth.role() = 'service_role');

-- Team Members: Team members and admins
CREATE POLICY "Team members can view team membership" ON business_innovation_team_members
  FOR SELECT USING (
    user_id = auth.uid() OR
    EXISTS (SELECT 1 FROM business_innovation_team_members btm WHERE btm.team_id = business_innovation_team_members.team_id AND btm.user_id = auth.uid())
  );

-- Submissions: Team members and admins
CREATE POLICY "Team members can manage their submissions" ON business_innovation_submissions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM business_innovation_teams WHERE id = team_id AND leader_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM business_innovation_team_members WHERE team_id = business_innovation_submissions.team_id AND user_id = auth.uid())
  );

-- Scoreboard: Public read for active entries
CREATE POLICY "Public can view scoreboard" ON business_innovation_scoreboard
  FOR SELECT USING (is_active = true);

-- Likes: Authenticated users can like
CREATE POLICY "Authenticated users can like teams" ON business_innovation_likes
  FOR ALL USING (auth.role() = 'authenticated');

-- Activity Log: Public read, system write
CREATE POLICY "Public can view activity log" ON business_innovation_activity_log
  FOR SELECT USING (true);

-- Announcements: Public read, admin write
CREATE POLICY "Public can view announcements" ON business_innovation_announcements
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage announcements" ON business_innovation_announcements
  FOR ALL USING (auth.role() = 'service_role');

-- Indexes for performance
CREATE INDEX idx_business_innovation_teams_leader ON business_innovation_teams(leader_id);
CREATE INDEX idx_business_innovation_teams_idea ON business_innovation_teams(selected_idea_id);
CREATE INDEX idx_business_innovation_team_members_team ON business_innovation_team_members(team_id);
CREATE INDEX idx_business_innovation_team_members_user ON business_innovation_team_members(user_id);
CREATE INDEX idx_business_innovation_submissions_team ON business_innovation_submissions(team_id);
CREATE INDEX idx_business_innovation_scoreboard_team ON business_innovation_scoreboard(team_id);
CREATE INDEX idx_business_innovation_likes_team ON business_innovation_likes(team_id);
CREATE INDEX idx_business_innovation_activity_log_team ON business_innovation_activity_log(team_id);
CREATE INDEX idx_business_innovation_activity_log_created ON business_innovation_activity_log(created_at DESC);

-- Functions for automatic phase management
CREATE OR REPLACE FUNCTION update_business_innovation_phase()
RETURNS void AS $$
DECLARE
  current_time TIMESTAMP WITH TIME ZONE := now();
  settings_record RECORD;
BEGIN
  SELECT * INTO settings_record FROM business_innovation_settings LIMIT 1;

  IF settings_record.is_active THEN
    IF current_time >= settings_record.phase_3_end THEN
      UPDATE business_innovation_settings SET current_phase = 4; -- completed
    ELSIF current_time >= settings_record.phase_3_start THEN
      UPDATE business_innovation_settings SET current_phase = 3; -- phase 3
    ELSIF current_time >= settings_record.phase_2_start THEN
      UPDATE business_innovation_settings SET current_phase = 2; -- phase 2
    ELSIF current_time >= settings_record.phase_1_start THEN
      UPDATE business_innovation_settings SET current_phase = 1; -- phase 1
    ELSE
      UPDATE business_innovation_settings SET current_phase = 0; -- pre-launch
    END IF;
  ELSE
    UPDATE business_innovation_settings SET current_phase = 0;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to update team progress and scoreboard
CREATE OR REPLACE FUNCTION update_team_progress(team_uuid UUID, new_progress INTEGER)
RETURNS void AS $$
BEGIN
  -- Update team progress
  UPDATE business_innovation_teams
  SET progress_percentage = new_progress, updated_at = now()
  WHERE id = team_uuid;

  -- Update scoreboard
  INSERT INTO business_innovation_scoreboard (team_id, phase, progress_percentage, last_activity, updated_at)
  VALUES (team_uuid, 1, new_progress, now(), now())
  ON CONFLICT (team_id, phase)
  DO UPDATE SET
    progress_percentage = new_progress,
    last_activity = now(),
    updated_at = now();

  -- Log activity
  INSERT INTO business_innovation_activity_log (team_id, activity_type, activity_data, phase)
  VALUES (team_uuid, 'progress_updated', jsonb_build_object('progress', new_progress), 1);
END;
$$ LANGUAGE plpgsql;

-- Function to automatically create teams for registered users
CREATE OR REPLACE FUNCTION create_business_innovation_team_for_registration()
RETURNS trigger AS $$
BEGIN
  -- Check if the registration is for Business Innovation module
  IF EXISTS (
    SELECT 1 FROM modules
    WHERE id = NEW.module_id
    AND title ILIKE '%business innovation%'
    AND NEW.status = 'approved'
  ) THEN
    -- Create a team for the user
    INSERT INTO business_innovation_teams (name, leader_id, registration_id)
    VALUES (
      'Team ' || split_part(NEW.users.full_name, ' ', 1),
      NEW.user_id,
      NEW.id
    );

    -- Add the user as team leader
    INSERT INTO business_innovation_team_members (team_id, user_id, role)
    SELECT id, NEW.user_id, 'leader'
    FROM business_innovation_teams
    WHERE registration_id = NEW.id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically create teams when users register for Business Innovation
CREATE TRIGGER create_business_innovation_team_trigger
  AFTER INSERT OR UPDATE ON registrations
  FOR EACH ROW
  EXECUTE FUNCTION create_business_innovation_team_for_registration();

-- Insert default settings
INSERT INTO business_innovation_settings (
  phase_1_start, phase_1_end, phase_2_start, phase_2_end, phase_3_start, phase_3_end,
  current_phase, is_active, max_teams_per_idea, allow_idea_proposals
) VALUES (
  '2025-12-28 00:00:00+00', '2026-01-06 23:59:59+00',
  '2026-01-07 00:00:00+00', '2026-01-08 23:59:59+00',
  '2026-01-09 00:00:00+00', '2026-01-11 23:59:59+00',
  0, false, 5, false
) ON CONFLICT DO NOTHING;