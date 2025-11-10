-- Add missing INSERT policy for users to create their own profiles during signup
CREATE POLICY "Users can create own profile" ON users
    FOR INSERT WITH CHECK (auth.uid() = id);