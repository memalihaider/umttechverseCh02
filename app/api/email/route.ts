import { NextRequest, NextResponse } from 'next/server'
import { sendRegistrationConfirmation, sendPaymentApproved, sendPaymentRejected } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const { type, email, fullName, registrationId, moduleName, reason } = await request.json()

    let success = false

    switch (type) {
      case 'registration_confirmation':
        success = await sendRegistrationConfirmation(email, fullName, registrationId, moduleName)
        break
      case 'payment_approved':
        success = await sendPaymentApproved(email, fullName, registrationId, moduleName)
        break
      case 'payment_rejected':
        success = await sendPaymentRejected(email, fullName, registrationId, moduleName, reason)
        break
      default:
        return NextResponse.json({ error: 'Invalid email type' }, { status: 400 })
    }

    if (success) {
      return NextResponse.json({ message: 'Email sent successfully' })
    } else {
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }
  } catch (error) {
    console.error('Email API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}