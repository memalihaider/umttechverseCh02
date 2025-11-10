-- Add certificate columns to registrations table
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS certificate_url TEXT;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS certificate_generated_at TIMESTAMP WITH TIME ZONE;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_registrations_certificate_url ON registrations(certificate_url);