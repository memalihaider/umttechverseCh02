-- Add certificate columns to registrations table (only if they don't exist)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'registrations' AND column_name = 'certificate_url') THEN
        ALTER TABLE registrations ADD COLUMN certificate_url TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'registrations' AND column_name = 'certificate_generated_at') THEN
        ALTER TABLE registrations ADD COLUMN certificate_generated_at TIMESTAMP WITH TIME ZONE;
    END IF;
END $$;

-- Create storage bucket for certificates (only if it doesn't exist)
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