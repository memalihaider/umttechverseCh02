import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables')
}

const supabaseAdmin = supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey) : null

export async function POST(request: NextRequest) {
  console.log('Check CNIC availability API called')

  try {
    // Check if environment variables are available
    if (!supabaseUrl || !supabaseServiceKey || !supabaseAdmin) {
      console.error('Environment variables not configured')
      return NextResponse.json({
        error: 'Server configuration error',
        details: 'Database connection not available'
      }, { status: 500 })
    }

    const { cnic } = await request.json()

    console.log('Checking CNIC availability:', cnic)

    if (!cnic) {
      return NextResponse.json({
        error: 'CNIC is required'
      }, { status: 400 })
    }

    // Check if CNIC already exists
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('cnic', cnic)
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      console.error('Error checking CNIC:', error)
      return NextResponse.json({
        error: 'Failed to check CNIC availability',
        details: error.message
      }, { status: 500 })
    }

    const isAvailable = !data // If no data returned, CNIC is available

    console.log('CNIC availability result:', { cnic, isAvailable })

    return NextResponse.json({
      available: isAvailable,
      message: isAvailable ? 'CNIC is available' : 'CNIC is already registered'
    })
  } catch (error) {
    console.error('Unexpected error in check-cnic API:', error)
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}