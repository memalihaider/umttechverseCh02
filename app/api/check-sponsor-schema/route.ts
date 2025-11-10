import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Try to select a sponsor to check if the table exists and get column info
    const { data, error } = await supabase
      .from('sponsors')
      .select('*')
      .limit(1)

    if (error) {
      return NextResponse.json({
        error: 'Failed to query sponsors table',
        details: error.message,
        sql_to_run: `
-- Add the 'type' column to the sponsors table
-- Run this SQL in your Supabase SQL Editor (Dashboard > SQL Editor)

ALTER TABLE sponsors ADD COLUMN IF NOT EXISTS type TEXT;

-- Create an index for better query performance
CREATE INDEX IF NOT EXISTS idx_sponsors_type ON sponsors(type);

-- Optional: Add a check constraint to limit values to 'partner' or 'collaborator'
-- ALTER TABLE sponsors ADD CONSTRAINT chk_sponsor_type CHECK (type IN ('partner', 'collaborator'));
        `.trim()
      }, { status: 500 })
    }

    // Check if type column exists in the data
    const hasTypeColumn = data && data.length > 0 && 'type' in data[0]

    return NextResponse.json({
      success: true,
      hasTypeColumn,
      sampleData: data?.[0] || null,
      message: hasTypeColumn
        ? 'Type column already exists!'
        : 'Type column is missing. Run the SQL above in your Supabase dashboard.',
      sql_to_run: hasTypeColumn ? null : `
-- Add the 'type' column to the sponsors table
-- Run this SQL in your Supabase SQL Editor (Dashboard > SQL Editor)

ALTER TABLE sponsors ADD COLUMN IF NOT EXISTS type TEXT;

-- Create an index for better query performance
CREATE INDEX IF NOT EXISTS idx_sponsors_type ON sponsors(type);

-- Optional: Add a check constraint to limit values to 'partner' or 'collaborator'
-- ALTER TABLE sponsors ADD CONSTRAINT chk_sponsor_type CHECK (type IN ('partner', 'collaborator'));
      `.trim()
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}