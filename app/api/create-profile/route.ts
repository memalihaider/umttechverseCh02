import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables')
}

const supabaseAdmin = supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey) : null

export async function POST(request: NextRequest) {
  console.log('Create profile API called')

  try {
    // Check if environment variables are available
    if (!supabaseUrl || !supabaseServiceKey || !supabaseAdmin) {
      console.error('Environment variables not configured')
      return NextResponse.json({
        error: 'Server configuration error',
        details: 'Database connection not available'
      }, { status: 500 })
    }

    const { userId, fullName, email, cnic, phone, rollNo, university } = await request.json()

    console.log('Received data:', { userId, fullName, email, cnic, phone, rollNo, university })

    if (!userId || !fullName || !cnic || !phone || !university) {
      console.error('Missing required fields')
      return NextResponse.json({
        error: 'Missing required fields',
        details: 'userId, fullName, cnic, phone, and university are required'
      }, { status: 400 })
    }

    const { data, error } = await supabaseAdmin
      .from('users')
      .insert({
        id: userId,
        full_name: fullName,
        cnic: cnic,
        phone: phone,
        roll_no: rollNo || null,
        university: university,
        role: 'user',
      })
      .select()

    if (error) {
      console.error('Error creating user profile:', error)
      return NextResponse.json({
        error: 'Failed to create user profile',
        details: error.message
      }, { status: 500 })
    }

    console.log('User profile created successfully:', data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Unexpected error in create-profile API:', error)
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}