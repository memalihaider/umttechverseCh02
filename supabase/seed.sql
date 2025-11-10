-- Seed data for Techverse 2026

-- Insert modules
INSERT INTO modules (slug, title, description, category, fee, team_size_min, team_size_max) VALUES
('web-development', 'Web Development Challenge', 'Build innovative web applications using modern frameworks', 'Development', 1500, 1, 4),
('mobile-app', 'Mobile App Development', 'Create mobile applications for Android/iOS platforms', 'Development', 2000, 1, 4),
('ai-ml', 'AI & Machine Learning', 'Develop AI/ML solutions for real-world problems', 'AI/ML', 2500, 1, 4),
('data-science', 'Data Science Competition', 'Analyze datasets and build predictive models', 'Data Science', 2000, 1, 4),
('cyber-security', 'Cyber Security Challenge', 'Test and demonstrate cyber security skills', 'Security', 1800, 1, 4),
('iot', 'Internet of Things', 'Build IoT solutions and smart devices', 'Hardware', 2200, 1, 4),
('blockchain', 'Blockchain Innovation', 'Develop blockchain-based applications', 'Blockchain', 3000, 1, 4),
('game-dev', 'Game Development', 'Create engaging games and interactive experiences', 'Gaming', 1800, 1, 4),
('ar-vr', 'AR/VR Experience', 'Build augmented/virtual reality applications', 'XR', 2800, 1, 4),
('cloud-computing', 'Cloud Computing', 'Design and deploy cloud-native solutions', 'Cloud', 2000, 1, 4),
('ui-ux', 'UI/UX Design', 'Create beautiful and user-friendly interfaces', 'Design', 1200, 1, 3),
('startup-pitch', 'Startup Pitch Competition', 'Present innovative business ideas', 'Business', 1000, 1, 5),
('hackathon', '24-Hour Hackathon', 'Solve real-world problems in 24 hours', 'Development', 500, 1, 4),
('coding-competition', 'Coding Competition', 'Compete in algorithmic programming challenges', 'Programming', 800, 1, 3),
('robotics', 'Robotics Challenge', 'Build and program autonomous robots', 'Hardware', 2500, 1, 4),
('open-innovation', 'Open Innovation', 'Work on any innovative project of your choice', 'Innovation', 1500, 1, 4);

-- Insert sample leadership team (2026)
-- Note: In a real app, you'd have actual user IDs from auth.users
-- For now, we'll insert placeholder data

-- Create a sample admin user (this would normally be done through auth)
-- INSERT INTO users (id, full_name, cnic, phone, roll_no, university, role) VALUES
-- ('admin-uuid-here', 'Admin User', '12345-6789012-3', '+923001234567', '2021-CS-001', 'Sample University', 'admin');

-- Sample team members would be added through the admin panel
-- For now, we'll create a teams table extension or use a separate table for team management

-- Create teams table for leadership
CREATE TABLE teams (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL, -- Executives, Supervisors, Directors, Leads, Members
    image_url TEXT,
    linkedin_url TEXT,
    year INTEGER NOT NULL DEFAULT 2026,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample team members
INSERT INTO teams (name, title, category, year) VALUES
('Ahmed Khan', 'Chief Executive Officer', 'Executives', 2026),
('Sara Ahmed', 'Chief Operating Officer', 'Executives', 2026),
('Bilal Hassan', 'Chief Technology Officer', 'Executives', 2026),
('Ayesha Malik', 'Director of Events', 'Directors', 2026),
('Usman Ali', 'Director of Marketing', 'Directors', 2026),
('Fatima Noor', 'Director of Sponsorship', 'Directors', 2026),
('Zainab Khan', 'Lead Developer', 'Leads', 2026),
('Omar Farooq', 'Lead Designer', 'Leads', 2026),
('Hira Shah', 'Lead Coordinator', 'Leads', 2026);

-- Create sponsors table
CREATE TABLE sponsors (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    logo_url TEXT,
    website_url TEXT,
    tier TEXT NOT NULL, -- Platinum, Gold, Silver, Bronze
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample sponsors
INSERT INTO sponsors (name, tier) VALUES
('TechCorp Pakistan', 'Platinum'),
('Innovate Solutions', 'Gold'),
('Digital Dynamics', 'Gold'),
('Future Systems', 'Silver'),
('Code Masters', 'Silver'),
('DevHub Pakistan', 'Bronze');

-- Create content table for CMS
CREATE TABLE content (
    id SERIAL PRIMARY KEY,
    page TEXT NOT NULL, -- home, about, rules, schedule, contact
    section TEXT NOT NULL,
    title TEXT,
    content TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample content
INSERT INTO content (page, section, title, content) VALUES
('home', 'hero', 'Welcome to Techverse 2026', 'Join Pakistan''s premier technology event featuring 16 exciting modules, workshops, and networking opportunities.'),
('home', 'stats', 'Event Statistics', '2K+ participants, 16 modules, 3 days of innovation'),
('about', 'mission', 'Our Mission', 'To foster innovation, collaboration, and technological advancement in Pakistan''s tech community.'),
('rules', 'general', 'General Rules', 'All participants must follow the code of conduct. Plagiarism will result in disqualification.'),
('schedule', 'day1', 'Day 1 - Opening Ceremony', 'Registration, opening ceremony, and workshop sessions.'),
('contact', 'info', 'Contact Information', 'For inquiries, email us at info@techverse2026.pk');

-- Enable RLS on new tables
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Teams are publicly readable" ON teams FOR SELECT USING (true);
CREATE POLICY "Sponsors are publicly readable" ON sponsors FOR SELECT USING (true);
CREATE POLICY "Content is publicly readable" ON content FOR SELECT USING (true);

-- Admin write policies
CREATE POLICY "Admins can manage teams" ON teams FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can manage sponsors" ON sponsors FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can manage content" ON content FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);