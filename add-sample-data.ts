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

async function addSampleData() {
  console.log('📊 Adding sample data for dashboard testing...\n')

  try {
    // Add sample modules
    console.log('1. Adding sample modules...')
    const modulesData = [
      {
        slug: 'web-development',
        title: 'Web Development Challenge',
        description: 'Build innovative web applications',
        category: 'Technical',
        fee: 1500,
        team_size_min: 1,
        team_size_max: 4,
        is_active: true
      },
      {
        slug: 'mobile-app',
        title: 'Mobile App Development',
        description: 'Create mobile applications',
        category: 'Technical',
        fee: 2000,
        team_size_min: 1,
        team_size_max: 4,
        is_active: true
      },
      {
        slug: 'ai-ml',
        title: 'AI & Machine Learning',
        description: 'Develop AI/ML solutions',
        category: 'AI/ML',
        fee: 2500,
        team_size_min: 1,
        team_size_max: 4,
        is_active: false
      }
    ]

    const { data: modules, error: modulesError } = await supabase
      .from('modules')
      .insert(modulesData)
      .select()

    if (modulesError) {
      console.error('❌ Modules insertion failed:', modulesError.message)
    } else {
      console.log(`✅ Added ${modules.length} modules`)
    }

    // Add sample team members
    console.log('\n2. Adding sample team members...')
    const teamsData = [
      {
        name: 'Ahmed Khan',
        title: 'Chief Executive Officer',
        category: 'Executives',
        year: 2026,
        is_active: true
      },
      {
        name: 'Sara Ahmed',
        title: 'Chief Operating Officer',
        category: 'Executives',
        year: 2026,
        is_active: true
      },
      {
        name: 'Bilal Hassan',
        title: 'Lead Developer',
        category: 'Leads',
        year: 2026,
        is_active: true
      },
      {
        name: 'Ayesha Malik',
        title: 'Team Member',
        category: 'Members',
        year: 2026,
        is_active: false
      }
    ]

    const { data: teams, error: teamsError } = await supabase
      .from('teams')
      .insert(teamsData)
      .select()

    if (teamsError) {
      console.error('❌ Teams insertion failed:', teamsError.message)
    } else {
      console.log(`✅ Added ${teams.length} team members`)
    }

    // Add sample sponsors
    console.log('\n3. Adding sample sponsors...')
    const sponsorsData = [
      {
        name: 'TechCorp Pakistan',
        tier: 'Platinum',
        is_active: true
      },
      {
        name: 'Innovate Solutions',
        tier: 'Gold',
        is_active: true
      },
      {
        name: 'Digital Dynamics',
        tier: 'Silver',
        is_active: true
      },
      {
        name: 'Future Systems',
        tier: 'Bronze',
        is_active: false
      }
    ]

    const { data: sponsors, error: sponsorsError } = await supabase
      .from('sponsors')
      .insert(sponsorsData)
      .select()

    if (sponsorsError) {
      console.error('❌ Sponsors insertion failed:', sponsorsError.message)
    } else {
      console.log(`✅ Added ${sponsors.length} sponsors`)
    }

    // Add sample content
    console.log('\n4. Adding sample content...')
    const contentData = [
      {
        page: 'home',
        section: 'hero',
        title: 'Welcome to Techverse 2026',
        content: 'Join Pakistan\'s premier technology event',
        is_active: true
      },
      {
        page: 'about',
        section: 'mission',
        title: 'Our Mission',
        content: 'To foster innovation and collaboration',
        is_active: true
      }
    ]

    const { data: content, error: contentError } = await supabase
      .from('content')
      .insert(contentData)
      .select()

    if (contentError) {
      console.error('❌ Content insertion failed:', contentError.message)
    } else {
      console.log(`✅ Added ${content.length} content items`)
    }

    // Create a sample user for registration testing
    console.log('\n5. Creating sample user for registration...')
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
      email: 'test@example.com',
      password: 'test123456',
      email_confirm: true
    })

    if (authError && !authError.message.includes('already registered')) {
      console.error('❌ User creation failed:', authError.message)
    } else {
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
          console.error('❌ Profile creation failed:', profileError.message)
        } else {
          console.log('✅ Sample user created')

          // Add a sample registration
          console.log('6. Adding sample registration...')
          if (modules && modules.length > 0) {
            const { data: registration, error: regError } = await supabase
              .from('registrations')
              .insert({
                user_id: userId,
                module_id: modules[0].id,
                team_members: { members: ['Test User'] },
                payment_amount: 1500,
                status: 'approved'
              })
              .select()
              .single()

            if (regError) {
              console.error('❌ Registration creation failed:', regError.message)
            } else {
              console.log('✅ Sample registration created')
            }
          } else {
            console.log('⚠️ No modules available for registration')
          }
        }
      }
    }

    console.log('\n🎉 Sample data added successfully!')
    console.log('\n📈 Expected Dashboard Statistics:')
    console.log('- Total Registrations: 1')
    console.log('- Active Modules: 2 (web-development, mobile-app)')
    console.log('- Team Members: 3 (3 active)')
    console.log('- Active Sponsors: 3')

  } catch (error) {
    console.error('❌ Error adding sample data:', error)
  }
}

addSampleData()