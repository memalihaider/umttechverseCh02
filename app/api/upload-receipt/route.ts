import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables for upload')
}

const supabaseAdmin = supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey) : null

export async function POST(request: NextRequest) {
  console.log('Upload receipt API called')

  try {
    // Check if environment variables are available
    if (!supabaseUrl || !supabaseServiceKey || !supabaseAdmin) {
      console.error('Environment variables not configured for upload')
      return NextResponse.json({
        error: 'Server configuration error',
        details: 'Storage connection not available'
      }, { status: 500 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({
        error: 'No file provided',
        details: 'File is required for upload'
      }, { status: 400 })
    }

    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024 // 5MB in bytes
    if (file.size > maxSize) {
      return NextResponse.json({
        error: 'File too large',
        details: 'File size must be less than 5MB'
      }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({
        error: 'Invalid file type',
        details: 'Please upload a valid image file (JPEG, PNG, GIF, or WebP)'
      }, { status: 400 })
    }

    // Generate unique filename
    const fileExt = file.name.split('.').pop()
    const fileName = `payment-receipt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`

    console.log('Uploading file:', { fileName, fileSize: file.size, fileType: file.type })

    // Convert File to ArrayBuffer for Supabase upload
    const arrayBuffer = await file.arrayBuffer()
    const fileBuffer = new Uint8Array(arrayBuffer)

    // Upload file to Supabase storage
    const { data, error } = await supabaseAdmin.storage
      .from('payment-receipts')
      .upload(fileName, fileBuffer, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type
      })

    if (error) {
      console.error('Supabase storage upload error:', error)
      return NextResponse.json({
        error: 'Upload failed',
        details: error.message
      }, { status: 500 })
    }

    // Get public URL
    const { data: urlData } = supabaseAdmin.storage
      .from('payment-receipts')
      .getPublicUrl(fileName)

    if (!urlData.publicUrl) {
      console.error('Failed to get public URL')
      return NextResponse.json({
        error: 'Upload completed but URL generation failed',
        details: 'No public URL received'
      }, { status: 500 })
    }

    console.log('Upload successful:', urlData.publicUrl)
    return NextResponse.json({
      success: true,
      url: urlData.publicUrl,
      fileName: fileName
    })

  } catch (error) {
    console.error('Unexpected error in upload API:', error)
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}