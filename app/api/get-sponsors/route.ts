import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('sponsors')
      .select('*')

    if (error) {
      return NextResponse.json({
        error: 'Failed to fetch sponsors',
        details: error.message
      }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      sponsors: data,
      count: data?.length || 0
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}