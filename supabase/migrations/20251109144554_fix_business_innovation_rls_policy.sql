-- Fix the RLS policy for business_innovation_ideas to reference the correct 'users' table

DROP POLICY IF EXISTS "Admins can manage ideas" ON business_innovation_ideas;

CREATE POLICY "Admins can manage ideas" ON business_innovation_ideas
  FOR ALL USING (
    auth.role() = 'service_role' OR
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );
