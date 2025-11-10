-- Update the RLS policy for business_innovation_ideas to allow admin users
DROP POLICY IF EXISTS "Admins can manage ideas" ON business_innovation_ideas;

CREATE POLICY "Admins can manage ideas" ON business_innovation_ideas
  FOR ALL USING (
    auth.role() = 'service_role' OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );