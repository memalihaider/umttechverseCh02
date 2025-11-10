-- Create custom types
CREATE TYPE registration_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE user_role AS ENUM ('user', 'admin');

-- Create sequence for registration IDs
CREATE SEQUENCE reg_seq START 1;

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    cnic TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL,
    roll_no TEXT,
    university TEXT NOT NULL,
    role user_role DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Modules table
CREATE TABLE modules (
    id SERIAL PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    fee INTEGER NOT NULL DEFAULT 0,
    team_size_min INTEGER NOT NULL DEFAULT 1,
    team_size_max INTEGER NOT NULL DEFAULT 1,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Teams table (leadership team members)
CREATE TABLE teams (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL, -- Executives, Directors, Supervisors, Leads, Members
    image_url TEXT,
    linkedin_url TEXT,
    year INTEGER NOT NULL DEFAULT 2026,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sponsors table
CREATE TABLE sponsors (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    logo_url TEXT,
    website_url TEXT,
    tier TEXT NOT NULL, -- Platinum, Gold, Silver, Bronze
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Content table (CMS for dynamic content)
CREATE TABLE content (
    id SERIAL PRIMARY KEY,
    page TEXT NOT NULL, -- home, about, rules, schedule, contact
    section TEXT NOT NULL, -- hero, mission, etc.
    title TEXT,
    content TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Registrations table
CREATE TABLE registrations (
    id SERIAL PRIMARY KEY,
    reg_uid TEXT NOT NULL UNIQUE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    module_id INTEGER REFERENCES modules(id),
    team_members JSONB DEFAULT '[]',
    payment_amount INTEGER NOT NULL,
    payment_proof_url TEXT,
    status registration_status DEFAULT 'pending',
    rejection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Certificates table
CREATE TABLE certificates (
    id SERIAL PRIMARY KEY,
    registration_id INTEGER REFERENCES registrations(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit logs table
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    actor_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    table_name TEXT,
    record_id INTEGER,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function to generate registration UID
CREATE OR REPLACE FUNCTION generate_registration_uid(reg_id INTEGER)
RETURNS TEXT AS $$
DECLARE
    uid TEXT;
BEGIN
    uid := 'TV2026-' || LPAD(reg_id::TEXT, 6, '0');
    RETURN uid;
END;
$$ LANGUAGE plpgsql;

-- Function to automatically generate reg_uid on insert
CREATE OR REPLACE FUNCTION set_registration_uid()
RETURNS TRIGGER AS $$
BEGIN
    NEW.reg_uid := generate_registration_uid(NEW.id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to set reg_uid after insert
CREATE TRIGGER trigger_set_registration_uid
    AFTER INSERT ON registrations
    FOR EACH ROW
    EXECUTE FUNCTION set_registration_uid();

-- Row Level Security (RLS) policies

-- Users can only see their own data
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Admins can see all users
CREATE POLICY "Admins can view all users" ON users
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Modules are public read
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Modules are publicly readable" ON modules
    FOR SELECT USING (true);

-- Only admins can modify modules
CREATE POLICY "Admins can manage modules" ON modules
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Teams are public read
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Teams are publicly readable" ON teams
    FOR SELECT USING (true);

-- Only admins can modify teams
CREATE POLICY "Admins can manage teams" ON teams
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Sponsors are public read
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sponsors are publicly readable" ON sponsors
    FOR SELECT USING (true);

-- Only admins can modify sponsors
CREATE POLICY "Admins can manage sponsors" ON sponsors
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Content is public read
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Content is publicly readable" ON content
    FOR SELECT USING (true);

-- Only admins can modify content
CREATE POLICY "Admins can manage content" ON content
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Users can see their own registrations, admins can see all
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own registrations" ON registrations
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create registrations" ON registrations
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pending registrations" ON registrations
    FOR UPDATE USING (auth.uid() = user_id AND status = 'pending');
CREATE POLICY "Admins can manage all registrations" ON registrations
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Certificates access through registrations
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own certificates" ON certificates
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM registrations
            WHERE registrations.id = certificates.registration_id
            AND registrations.user_id = auth.uid()
        )
    );
CREATE POLICY "Admins can manage certificates" ON certificates
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Only admins can see audit logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view audit logs" ON audit_logs
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users
            WHERE id = auth.uid() AND role = 'admin'
        )
    );
CREATE POLICY "System can insert audit logs" ON audit_logs
    FOR INSERT WITH CHECK (true);

-- Indexes for performance
CREATE INDEX idx_registrations_user_id ON registrations(user_id);
CREATE INDEX idx_registrations_module_id ON registrations(module_id);
CREATE INDEX idx_registrations_status ON registrations(status);
CREATE INDEX idx_registrations_reg_uid ON registrations(reg_uid);
CREATE INDEX idx_certificates_registration_id ON certificates(registration_id);
CREATE INDEX idx_audit_logs_actor_id ON audit_logs(actor_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX idx_teams_category ON teams(category);
CREATE INDEX idx_teams_year ON teams(year);
CREATE INDEX idx_sponsors_tier ON sponsors(tier);
CREATE INDEX idx_content_page_section ON content(page, section);

-- Updated at triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_modules_updated_at BEFORE UPDATE ON modules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_registrations_updated_at BEFORE UPDATE ON registrations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_teams_updated_at BEFORE UPDATE ON teams
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE ON sponsors
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_content_updated_at BEFORE UPDATE ON content
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();