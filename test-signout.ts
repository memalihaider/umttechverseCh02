import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testSignOut() {
  console.log('🧪 Testing Sign-out Functionality...\n')

  try {
    // First, sign in as admin
    console.log('1. Signing in as admin...')
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: 'admin@techverse2026.pk',
      password: 'admin123456'
    })

    if (signInError) {
      console.error('❌ Sign in failed:', signInError.message)
      return
    }

    console.log('✅ Signed in successfully as:', signInData.user?.email)

    // Check session
    const { data: sessionData } = await supabase.auth.getSession()
    console.log('2. Session check - User authenticated:', !!sessionData.session)

    // Sign out
    console.log('3. Signing out...')
    const { error: signOutError } = await supabase.auth.signOut()

    if (signOutError) {
      console.error('❌ Sign out failed:', signOutError.message)
      return
    }

    console.log('✅ Sign out completed')

    // Check session after sign out
    const { data: postSignOutSession } = await supabase.auth.getSession()
    console.log('4. Post-signout session check - User authenticated:', !!postSignOutSession.session)

    if (!postSignOutSession.session) {
      console.log('✅ Sign-out functionality working correctly!')
    } else {
      console.log('⚠️ Sign-out may not be working properly')
    }

    console.log('\n🎉 Sign-out test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testSignOut()