import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function createTestUser() {
  try {
    const { data: authUser, error } = await supabase.auth.admin.createUser({
      email: 'test@example.com',
      password: 'test123456',
      email_confirm: true
    })

    if (error && !error.message?.includes('already registered')) {
      console.error('Error creating user:', error.message)
      return
    }

    const userId = authUser?.user?.id
    if (userId) {
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: userId,
          full_name: 'Test User',
          cnic: '12345-6789012-3',
          phone: '+923001234567',
          roll_no: '2021-CS-001',
          university: 'Test University',
          role: 'user'
        })

      if (profileError) {
        console.error('Profile creation error:', profileError.message)
        return
      }

      // Add registration
      const { data: modules } = await supabase
        .from('modules')
        .select('id')
        .limit(1)

      if (modules && modules.length > 0) {
        const { error: regError } = await supabase
          .from('registrations')
          .insert({
            user_id: userId,
            module_id: modules[0].id,
            team_members: { members: ['Test User'] },
            payment_amount: 1500,
            status: 'approved'
          })

        if (regError) {
          console.error('Registration error:', regError.message)
        } else {
          console.log('✅ Test user and registration created successfully')
        }
      }
    }
  } catch (error) {
    console.error('Unexpected error:', error)
  }
}

createTestUser()