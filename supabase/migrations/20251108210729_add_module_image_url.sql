-- Add image_url column to modules table (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'modules' AND column_name = 'image_url'
    ) THEN
        ALTER TABLE modules ADD COLUMN image_url TEXT;
    END IF;
END $$;

-- Add index for performance (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_indexes
        WHERE tablename = 'modules' AND indexname = 'idx_modules_image_url'
    ) THEN
        CREATE INDEX idx_modules_image_url ON modules(image_url);
    END IF;
END $$;