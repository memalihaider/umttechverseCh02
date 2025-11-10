import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // Test database connection
    const { data: registrations, error } = await supabase
      .from('registrations')
      .select('id, reg_uid, status, created_at')
      .limit(5)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Test real-time subscription (this will show if subscriptions are working)
    const channel = supabase
      .channel('test_channel')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'registrations'
      }, (payload) => {
        console.log('Test subscription received:', payload)
      })
      .subscribe()

    // Clean up after a short time
    setTimeout(() => {
      supabase.removeChannel(channel)
    }, 1000)

    return NextResponse.json({
      message: 'Database connection successful',
      registrations: registrations,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Test API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}