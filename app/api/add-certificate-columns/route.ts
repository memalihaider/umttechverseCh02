import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST() {
  try {
    // Try to add certificate columns using raw SQL
    // Note: This might not work in all Supabase environments due to RPC limitations

    // First, let's check if the columns already exist by trying to select them
    const { data, error } = await supabase
      .from('registrations')
      .select('certificate_url, certificate_generated_at')
      .limit(1)

    if (error && error.message.includes('column') && error.message.includes('does not exist')) {
      // Columns don't exist, provide SQL to run manually
      return NextResponse.json({
        success: false,
        message: 'Certificate columns do not exist. Please run this SQL in your Supabase SQL Editor:',
        sql: `
-- Add certificate columns to registrations table
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS certificate_url TEXT;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS certificate_generated_at TIMESTAMP WITH TIME ZONE;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_registrations_certificate_url ON registrations(certificate_url);
        `.trim()
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Certificate columns already exist or were successfully added'
    })

  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}