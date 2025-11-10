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

async function testAdminFunctionality() {
  console.log('🧪 Testing Admin Panel Functionality...\n')

  try {
    // Test 1: Check admin user exists
    console.log('1. Checking admin user...')
    const { data: adminUser, error: adminError } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'admin')
      .single()

    if (adminError) {
      console.error('❌ Admin user check failed:', adminError.message)
    } else {
      console.log('✅ Admin user found:', adminUser.full_name, '-', adminUser.role)
    }

    // Test 2: Check modules data
    console.log('\n2. Checking modules data...')
    const { data: modules, error: modulesError } = await supabase
      .from('modules')
      .select('*')
      .limit(5)

    if (modulesError) {
      console.error('❌ Modules fetch failed:', modulesError.message)
    } else {
      console.log(`✅ Found ${modules.length} modules`)
      modules.forEach(m => console.log(`   - ${m.title} (${m.category}) - Rs.${m.fee}`))
    }

    // Test 3: Check teams data
    console.log('\n3. Checking teams data...')
    const { data: teams, error: teamsError } = await supabase
      .from('teams')
      .select('*')
      .limit(5)

    if (teamsError) {
      console.error('❌ Teams fetch failed:', teamsError.message)
    } else {
      console.log(`✅ Found ${teams.length} team members`)
      teams.forEach(t => console.log(`   - ${t.name} (${t.category})`))
    }

    // Test 4: Check sponsors data
    console.log('\n4. Checking sponsors data...')
    const { data: sponsors, error: sponsorsError } = await supabase
      .from('sponsors')
      .select('*')
      .limit(5)

    if (sponsorsError) {
      console.error('❌ Sponsors fetch failed:', sponsorsError.message)
    } else {
      console.log(`✅ Found ${sponsors.length} sponsors`)
      sponsors.forEach(s => console.log(`   - ${s.name} (${s.tier})`))
    }

    // Test 5: Check content data
    console.log('\n5. Checking content data...')
    const { data: content, error: contentError } = await supabase
      .from('content')
      .select('*')
      .limit(5)

    if (contentError) {
      console.error('❌ Content fetch failed:', contentError.message)
    } else {
      console.log(`✅ Found ${content.length} content items`)
      content.forEach(c => console.log(`   - ${c.page}/${c.section}: ${c.title || 'No title'}`))
    }

    // Test 6: Check registrations data
    console.log('\n6. Checking registrations data...')
    const { data: registrations, error: registrationsError } = await supabase
      .from('registrations')
      .select(`
        *,
        users (*),
        modules (*)
      `)
      .limit(3)

    if (registrationsError) {
      console.error('❌ Registrations fetch failed:', registrationsError.message)
    } else {
      console.log(`✅ Found ${registrations.length} registrations`)
      registrations.forEach(r => console.log(`   - ${r.reg_uid}: ${r.users?.full_name} - ${r.modules?.title} (${r.status})`))
    }

    // Test 7: Test module creation (CRUD)
    console.log('\n7. Testing module creation...')
    const testModule = {
      slug: 'test-module',
      title: 'Test Module',
      description: 'A test module for admin functionality',
      category: 'Testing',
      fee: 100,
      team_size_min: 1,
      team_size_max: 2,
      is_active: true
    }

    const { data: newModule, error: createError } = await supabase
      .from('modules')
      .insert(testModule)
      .select()
      .single()

    if (createError) {
      console.error('❌ Module creation failed:', createError.message)
    } else {
      console.log('✅ Module created successfully:', newModule.title)

      // Test update
      console.log('   Testing module update...')
      const { error: updateError } = await supabase
        .from('modules')
        .update({ title: 'Updated Test Module' })
        .eq('id', newModule.id)

      if (updateError) {
        console.error('❌ Module update failed:', updateError.message)
      } else {
        console.log('✅ Module updated successfully')
      }

      // Test delete
      console.log('   Testing module deletion...')
      const { error: deleteError } = await supabase
        .from('modules')
        .delete()
        .eq('id', newModule.id)

      if (deleteError) {
        console.error('❌ Module deletion failed:', deleteError.message)
      } else {
        console.log('✅ Module deleted successfully')
      }
    }

    console.log('\n🎉 Admin functionality test completed!')

  } catch (error) {
    console.error('❌ Test failed with error:', error)
  }
}

testAdminFunctionality()