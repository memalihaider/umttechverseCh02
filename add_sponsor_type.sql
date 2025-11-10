-- Add type field to sponsors table to distinguish between partners and collaborators
ALTER TABLE sponsors ADD COLUMN type TEXT DEFAULT 'partner' CHECK (type IN ('partner', 'collaborator'));

-- Update existing sponsors to be partners
UPDATE sponsors SET type = 'partner' WHERE type IS NULL;

-- Add some sample collaborators
INSERT INTO sponsors (name, logo_url, website_url, tier, type, is_active) VALUES
('University of Lahore', NULL, 'https://www.uol.edu.pk', 'Gold', 'collaborator', true),
('LUMS', NULL, 'https://lums.edu.pk', 'Platinum', 'collaborator', true),
('FAST NUCES', NULL, 'https://www.nu.edu.pk', 'Gold', 'collaborator', true),
('COMSATS University', NULL, 'https://www.comsats.edu.pk', 'Silver', 'collaborator', true);
