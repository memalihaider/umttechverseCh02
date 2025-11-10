import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testRealtimeUpdates() {
  console.log('🧪 Testing Real-time Updates...\n')

  let updateCount = 0

  try {
    // Set up real-time subscriptions
    console.log('1. Setting up real-time subscriptions...')

    const modulesChannel = supabase
      .channel('test_modules_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'modules'
      }, (payload) => {
        console.log('📡 Modules change detected:', payload.eventType)
        updateCount++
      })
      .subscribe()

    const teamsChannel = supabase
      .channel('test_teams_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'teams'
      }, (payload) => {
        console.log('📡 Teams change detected:', payload.eventType)
        updateCount++
      })
      .subscribe()

    const sponsorsChannel = supabase
      .channel('test_sponsors_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'sponsors'
      }, (payload) => {
        console.log('📡 Sponsors change detected:', payload.eventType)
        updateCount++
      })
      .subscribe()

    const contentChannel = supabase
      .channel('test_content_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'content'
      }, (payload) => {
        console.log('📡 Content change detected:', payload.eventType)
        updateCount++
      })
      .subscribe()

    const registrationsChannel = supabase
      .channel('test_registrations_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'registrations'
      }, (payload) => {
        console.log('📡 Registrations change detected:', payload.eventType)
        updateCount++
      })
      .subscribe()

    console.log('✅ Real-time subscriptions established')

    // Wait a moment for subscriptions to be ready
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Test 2: Create test data and observe real-time updates
    console.log('\n2. Testing real-time updates with data changes...')

    // Create a test module
    console.log('   Creating test module...')
    const { data: testModule, error: moduleError } = await supabase
      .from('modules')
      .insert({
        slug: 'realtime-test-module',
        title: 'Real-time Test Module',
        description: 'Testing real-time updates',
        category: 'Testing',
        fee: 100,
        team_size_min: 1,
        team_size_max: 2,
        is_active: true
      })
      .select()
      .single()

    if (moduleError) {
      console.error('❌ Test module creation failed:', moduleError.message)
    } else {
      console.log('✅ Test module created')
    }

    // Wait for real-time update
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Update the module
    console.log('   Updating test module...')
    const { error: updateError } = await supabase
      .from('modules')
      .update({ title: 'Updated Real-time Test Module' })
      .eq('id', testModule.id)

    if (updateError) {
      console.error('❌ Test module update failed:', updateError.message)
    } else {
      console.log('✅ Test module updated')
    }

    // Wait for real-time update
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Create a test team member
    console.log('   Creating test team member...')
    const { data: testTeam, error: teamError } = await supabase
      .from('teams')
      .insert({
        name: 'Real-time Test Member',
        title: 'Test Lead',
        category: 'Leads',
        year: 2026,
        is_active: true
      })
      .select()
      .single()

    if (teamError) {
      console.error('❌ Test team creation failed:', teamError.message)
    } else {
      console.log('✅ Test team member created')
    }

    // Wait for real-time update
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Create test content
    console.log('   Creating test content...')
    const { data: testContent, error: contentError } = await supabase
      .from('content')
      .insert({
        page: 'test',
        section: 'realtime',
        title: 'Real-time Test Content',
        content: 'Testing real-time content updates',
        is_active: true
      })
      .select()
      .single()

    if (contentError) {
      console.error('❌ Test content creation failed:', contentError.message)
    } else {
      console.log('✅ Test content created')
    }

    // Wait for real-time update
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Clean up test data
    console.log('\n3. Cleaning up test data...')
    await supabase.from('modules').delete().eq('id', testModule.id)
    await supabase.from('teams').delete().eq('id', testTeam.id)
    await supabase.from('content').delete().eq('id', testContent.id)

    console.log('✅ Test data cleaned up')

    // Wait for cleanup updates
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Clean up subscriptions
    console.log('\n4. Cleaning up subscriptions...')
    supabase.removeChannel(modulesChannel)
    supabase.removeChannel(teamsChannel)
    supabase.removeChannel(sponsorsChannel)
    supabase.removeChannel(contentChannel)
    supabase.removeChannel(registrationsChannel)

    console.log('✅ Subscriptions cleaned up')

    // Final results
    console.log(`\n📊 Real-time test results:`)
    console.log(`   - Total real-time events detected: ${updateCount}`)

    if (updateCount >= 6) { // INSERT + UPDATE for module, INSERT for team, INSERT for content, DELETE x3
      console.log('✅ Real-time updates working correctly!')
    } else {
      console.log('⚠️ Real-time updates may not be working properly')
    }

    console.log('\n🎉 Real-time updates test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testRealtimeUpdates()