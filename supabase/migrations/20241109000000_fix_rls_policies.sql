-- Fix the infinite recursion issue in RLS policies
-- The problem is that admin policies reference the users table which has RLS enabled

-- Drop the problematic policies
DROP POLICY IF EXISTS "Admins can view all users" ON users;
DROP POLICY IF EXISTS "Admins can manage modules" ON modules;
DROP POLICY IF EXISTS "Admins can manage teams" ON teams;
DROP POLICY IF EXISTS "Admins can manage sponsors" ON sponsors;
DROP POLICY IF EXISTS "Admins can manage content" ON content;
DROP POLICY IF EXISTS "Admins can manage all registrations" ON registrations;
DROP POLICY IF EXISTS "Admins can manage certificates" ON certificates;
DROP POLICY IF EXISTS "Admins can view audit logs" ON audit_logs;

-- Create a security definer function to check admin status
-- This function runs with elevated privileges and doesn't trigger RLS
CREATE OR REPLACE FUNCTION is_admin(user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Check if the user exists and has admin role
  RETURN EXISTS (
    SELECT 1 FROM users
    WHERE id = user_id AND role = 'admin'
  );
END;
$$;

-- Recreate the admin policies using the security definer function
CREATE POLICY "Admins can view all users" ON users
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage modules" ON modules
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage teams" ON teams
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage sponsors" ON sponsors
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage content" ON content
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage all registrations" ON registrations
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can manage certificates" ON certificates
    FOR ALL USING (is_admin());

CREATE POLICY "Admins can view audit logs" ON audit_logs
    FOR ALL USING (is_admin());
