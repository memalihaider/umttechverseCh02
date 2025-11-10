import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // Test Supabase storage configuration
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

    if (!supabaseUrl) {
      return NextResponse.json({
        error: 'NEXT_PUBLIC_SUPABASE_URL is not configured'
      }, { status: 500 })
    }

    // Test if payment-receipts bucket exists
    try {
      const { data: buckets, error } = await supabase.storage.listBuckets()

      if (error) {
        return NextResponse.json({
          error: 'Failed to list storage buckets',
          details: error.message
        }, { status: 500 })
      }

      const paymentReceiptsBucket = buckets.find(bucket => bucket.id === 'payment-receipts')

      if (!paymentReceiptsBucket) {
        return NextResponse.json({
          error: 'payment-receipts bucket does not exist',
          availableBuckets: buckets.map(b => b.id),
          instructions: 'Please create a bucket named "payment-receipts" in your Supabase dashboard'
        }, { status: 500 })
      }

      // Test upload by creating a small test file
      const testFileName = `test-${Date.now()}.txt`
      const testContent = 'This is a test file for Supabase storage'

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('payment-receipts')
        .upload(testFileName, new Blob([testContent]), {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) {
        return NextResponse.json({
          error: 'Failed to upload test file to payment-receipts bucket',
          details: uploadError.message,
          bucketExists: true
        }, { status: 500 })
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('payment-receipts')
        .getPublicUrl(testFileName)

      // Clean up test file
      await supabase.storage
        .from('payment-receipts')
        .remove([testFileName])

      return NextResponse.json({
        success: true,
        message: 'Supabase storage configuration is working',
        bucket: paymentReceiptsBucket,
        testUploadUrl: urlData.publicUrl,
        allBuckets: buckets.map(b => ({ id: b.id, name: b.name, public: b.public }))
      })

    } catch (storageError) {
      console.error('Supabase storage test error:', storageError)
      return NextResponse.json({
        error: 'Failed to test Supabase storage',
        details: storageError instanceof Error ? storageError.message : 'Unknown error'
      }, { status: 500 })
    }

  } catch (error) {
    console.error('Supabase storage test error:', error)
    return NextResponse.json({
      error: 'Internal server error during Supabase storage test',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}