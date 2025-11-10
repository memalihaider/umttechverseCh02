import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testRegistrationApproval() {
  console.log('🧪 Testing Registration Approval Process...\n')

  try {
    // Get the pending registration
    const { data: registration, error: fetchError } = await supabase
      .from('registrations')
      .select(`
        *,
        users:users!inner(*),
        modules:modules!inner(*)
      `)
      .eq('status', 'pending')
      .single()

    if (fetchError || !registration) {
      console.error('❌ No pending registration found')
      return
    }

    console.log('Found pending registration:', registration.reg_uid)
    console.log('User:', registration.users.full_name)
    console.log('Module:', registration.modules.title)

    // Test approval
    console.log('\n1. Testing approval...')
    const { error: updateError } = await supabase
      .from('registrations')
      .update({ status: 'approved' })
      .eq('id', registration.id)

    if (updateError) {
      console.error('❌ Approval failed:', updateError.message)
    } else {
      console.log('✅ Registration approved successfully')

      // Test email sending (this would normally be done via the API)
      console.log('2. Testing email notification...')
      try {
        const response = await fetch('http://localhost:3000/api/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'payment_approved',
            email: registration.users.email,
            fullName: registration.users.full_name,
            registrationId: registration.reg_uid,
            moduleName: registration.modules.title
          }),
        })

        if (response.ok) {
          console.log('✅ Email API call successful')
        } else {
          console.log('⚠️ Email API returned:', response.status)
        }
      } catch (emailError) {
        console.log('⚠️ Email sending failed (expected if SendGrid not configured):', (emailError as Error).message)
      }
    }

    // Test rejection
    console.log('\n3. Testing rejection...')
    const { error: rejectError } = await supabase
      .from('registrations')
      .update({ status: 'rejected', rejection_reason: 'Test rejection reason' })
      .eq('id', registration.id)

    if (rejectError) {
      console.error('❌ Rejection failed:', rejectError.message)
    } else {
      console.log('✅ Registration rejected successfully')

      // Test rejection email
      try {
        const response = await fetch('http://localhost:3000/api/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'payment_rejected',
            email: registration.users.email,
            fullName: registration.users.full_name,
            registrationId: registration.reg_uid,
            moduleName: registration.modules.title,
            reason: 'Test rejection reason'
          }),
        })

        if (response.ok) {
          console.log('✅ Rejection email API call successful')
        } else {
          console.log('⚠️ Rejection email API returned:', response.status)
        }
      } catch (emailError) {
        console.log('⚠️ Rejection email failed (expected if SendGrid not configured):', (emailError as Error).message)
      }
    }

    console.log('\n🎉 Registration approval/rejection test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testRegistrationApproval()