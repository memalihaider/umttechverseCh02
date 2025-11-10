import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST() {
  try {
    // Update sponsor with ID 1 to test
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('sponsors')
      .update({ type: 'partner' })
      .eq('id', 1)

    if (error) {
      return NextResponse.json({
        error: 'Failed to update sponsor',
        details: error.message
      }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      updatedCount: data?.length || 0,
      message: `Updated sponsor with ID 1`
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}