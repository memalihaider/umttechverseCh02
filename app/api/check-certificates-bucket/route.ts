import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Check if certificates bucket exists
    const { data: buckets, error } = await supabase.storage.listBuckets()

    if (error) {
      return NextResponse.json({
        error: 'Failed to check storage buckets',
        details: error.message
      }, { status: 500 })
    }

    const certificatesBucket = buckets?.find(bucket => bucket.name === 'certificates')

    if (!certificatesBucket) {
      return NextResponse.json({
        success: false,
        message: 'Certificates bucket does not exist. Please create it in your Supabase dashboard.',
        instructions: 'Go to Supabase Dashboard > Storage > Create bucket named "certificates" with public access enabled.'
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Certificates bucket exists and is ready for use'
    })

  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}