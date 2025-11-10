import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

// Load environment variables
config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function createAdminUser() {
  try {
    // Check if admin user already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'admin')
      .single()

    if (existingUser) {
      console.log('Admin user already exists!')
      console.log('Email: admin@techverse2026.pk')
      console.log('Password: admin123456')
      return
    }

    // Try to find the user by email first
    const { data: authUsers, error: listError } = await supabase.auth.admin.listUsers()

    if (listError) {
      console.error('Error listing users:', listError)
      return
    }

    const adminUser = authUsers.users.find(u => u.email === 'admin@techverse2026.pk')

    if (adminUser) {
      // User exists in auth, check if profile exists
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', adminUser.id)
        .single()

      if (profile) {
        // Update to admin role
        const { error: updateError } = await supabase
          .from('users')
          .update({ role: 'admin' })
          .eq('id', adminUser.id)

        if (updateError) {
          console.error('Error updating role:', updateError)
        } else {
          console.log('User updated to admin successfully!')
          console.log('Email: admin@techverse2026.pk')
          console.log('Password: admin123456')
        }
      } else {
        // Create profile
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: adminUser.id,
            full_name: 'Admin User',
            cnic: '99999-9999999-9',
            phone: '+923001234567',
            roll_no: '2021-CS-001',
            university: 'Techverse University',
            role: 'admin'
          })

        if (profileError) {
          console.error('Profile creation error:', profileError)
        } else {
          console.log('Admin user profile created successfully!')
          console.log('Email: admin@techverse2026.pk')
          console.log('Password: admin123456')
        }
      }
    } else {
      console.log('Admin user not found. Please create one manually.')
    }
  } catch (error) {
    console.error('Error:', error)
  }
}

createAdminUser()