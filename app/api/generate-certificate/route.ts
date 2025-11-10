import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import jsPDF from 'jspdf'

export async function POST(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: 'Database admin client not available' }, { status: 500 })
    }

    const { registrationId } = await request.json()

    if (!registrationId) {
      return NextResponse.json({ error: 'Registration ID is required' }, { status: 400 })
    }

    const supabase = supabaseAdmin

    // Get registration details with user and module info
    const { data: registration, error: regError } = await supabase
      .from('registrations')
      .select(`
        *,
        users:users!inner(*),
        modules:modules!inner(*)
      `)
      .eq('id', registrationId)
      .single()

    if (regError || !registration) {
      return NextResponse.json({ error: 'Registration not found' }, { status: 404 })
    }

    if ((registration as any).status !== 'approved') {
      return NextResponse.json({ error: 'Certificate can only be generated for approved registrations' }, { status: 400 })
    }

    // Generate certificate PDF
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    })

    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()

    // Background color
    doc.setFillColor(240, 248, 255) // Light blue background
    doc.rect(0, 0, pageWidth, pageHeight, 'F')

    // Border
    doc.setDrawColor(59, 130, 246) // Blue border
    doc.setLineWidth(3)
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20)

    // Title
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(36)
    doc.setTextColor(59, 130, 246) // Blue text
    doc.text('CERTIFICATE OF PARTICIPATION', pageWidth / 2, 50, { align: 'center' })

    // Event name
    doc.setFontSize(24)
    doc.setTextColor(0, 0, 0)
    doc.text('TECHVERSE 2026', pageWidth / 2, 70, { align: 'center' })

    // Certificate text
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(16)
    doc.text('This is to certify that', pageWidth / 2, 100, { align: 'center' })

    // Participant name
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(24)
    doc.setTextColor(59, 130, 246)
    doc.text((registration as any).users.full_name, pageWidth / 2, 120, { align: 'center' })

    // Module participation
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(16)
    doc.setTextColor(0, 0, 0)
    doc.text(`has successfully participated in the ${(registration as any).modules.title}`, pageWidth / 2, 140, { align: 'center' })

    // Module details
    doc.setFontSize(14)
    doc.text(`Module Category: ${(registration as any).modules.category}`, pageWidth / 2, 160, { align: 'center' })
    doc.text(`Registration ID: ${(registration as any).reg_uid}`, pageWidth / 2, 175, { align: 'center' })

    // Date
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    doc.text(`Date: ${currentDate}`, pageWidth / 2, 190, { align: 'center' })

    // Signatures section
    doc.setFontSize(12)
    doc.text('Organized by Techverse Team', 50, 220)
    doc.text('Verified by Admin', pageWidth - 50, 220, { align: 'right' })

    // Generate filename
    const filename = `certificate_${(registration as any).reg_uid}.pdf`

    // Convert to buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'))

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('certificates')
      .upload(filename, pdfBuffer, {
        contentType: 'application/pdf',
        upsert: true
      })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return NextResponse.json({ error: 'Failed to upload certificate' }, { status: 500 })
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('certificates')
      .getPublicUrl(filename)

    // Update registration with certificate URL
    const { error: updateError } = await (supabase as any)
      .from('registrations')
      .update({
        certificate_url: publicUrl,
        certificate_generated_at: new Date().toISOString()
      })
      .eq('id', registrationId)

    if (updateError) {
      console.error('Update error:', updateError)
      return NextResponse.json({ error: 'Failed to update registration' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      certificateUrl: publicUrl,
      message: 'Certificate generated successfully'
    })

  } catch (error) {
    console.error('Certificate generation error:', error)
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}