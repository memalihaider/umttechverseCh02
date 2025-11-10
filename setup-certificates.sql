-- Add certificate columns to registrations table
ALTER TABLE registrations
ADD COLUMN IF NOT EXISTS certificate_url TEXT,
ADD COLUMN IF NOT EXISTS certificate_generated_at TIMESTAMP WITH TIME ZONE;

-- Create storage bucket for certificates
INSERT INTO storage.buckets (id, name, public)
VALUES ('certificates', 'certificates', true)
ON CONFLICT (id) DO NOTHING;

-- Set up RLS policies for the certificates bucket
-- Allow service role to upload certificates
DROP POLICY IF EXISTS "Service role can upload certificates" ON storage.objects;
CREATE POLICY "Service role can upload certificates" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'certificates'
  AND auth.role() = 'service_role'
);

-- Allow public access to view certificates (since they're downloads)
DROP POLICY IF EXISTS "Public can view certificates" ON storage.objects;
CREATE POLICY "Public can view certificates" ON storage.objects
FOR SELECT USING (
  bucket_id = 'certificates'
);

-- Allow service role to delete certificates
DROP POLICY IF EXISTS "Service role can delete certificates" ON storage.objects;
CREATE POLICY "Service role can delete certificates" ON storage.objects
FOR DELETE USING (
  bucket_id = 'certificates'
  AND auth.role() = 'service_role'
);