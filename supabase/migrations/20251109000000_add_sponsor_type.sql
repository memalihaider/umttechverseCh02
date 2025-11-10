-- Add type column to sponsors table (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'sponsors' AND column_name = 'type'
    ) THEN
        ALTER TABLE sponsors ADD COLUMN type TEXT;
    END IF;
END $$;

-- Add index for performance (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_indexes
        WHERE tablename = 'sponsors' AND indexname = 'idx_sponsors_type'
    ) THEN
        CREATE INDEX idx_sponsors_type ON sponsors(type);
    END IF;
END $$;