import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testTeamManagement() {
  console.log('🧪 Testing Team Management...\n')

  try {
    // Test 1: Create new team member
    console.log('1. Creating new team member...')
    const newTeamMember = {
      name: 'Test Team Member',
      title: 'Test Coordinator',
      category: 'Supervisors',
      year: 2026,
      image_url: 'https://example.com/test.jpg',
      linkedin_url: 'https://linkedin.com/in/test',
      is_active: true
    }

    const { data: createdMember, error: createError } = await supabase
      .from('teams')
      .insert(newTeamMember)
      .select()
      .single()

    if (createError) {
      console.error('❌ Team member creation failed:', createError.message)
      return
    }

    console.log('✅ Team member created:', createdMember.name, '(ID:', createdMember.id + ')')

    // Test 2: Update team member
    console.log('\n2. Updating team member...')
    const updateData = {
      title: 'Senior Test Coordinator',
      category: 'Directors',
      year: 2027
    }

    const { data: updatedMember, error: updateError } = await supabase
      .from('teams')
      .update(updateData)
      .eq('id', createdMember.id)
      .select()
      .single()

    if (updateError) {
      console.error('❌ Team member update failed:', updateError.message)
    } else {
      console.log('✅ Team member updated:', updatedMember.name, '-', updatedMember.title)
    }

    // Test 3: Read team by category
    console.log('\n3. Reading team by category...')
    const { data: executives, error: execError } = await supabase
      .from('teams')
      .select('*')
      .eq('category', 'Executives')
      .eq('is_active', true)

    if (execError) {
      console.error('❌ Team read by category failed:', execError.message)
    } else {
      console.log(`✅ Found ${executives.length} active executives:`)
      executives.forEach(e => console.log(`   - ${e.name}: ${e.title}`))
    }

    // Test 4: Read team by year
    console.log('\n4. Reading team by year...')
    const { data: year2026, error: yearError } = await supabase
      .from('teams')
      .select('*')
      .eq('year', 2026)
      .eq('is_active', true)

    if (yearError) {
      console.error('❌ Team read by year failed:', yearError.message)
    } else {
      console.log(`✅ Found ${year2026.length} active 2026 team members`)
    }

    // Test 5: Deactivate team member
    console.log('\n5. Deactivating team member...')
    const { error: deactivateError } = await supabase
      .from('teams')
      .update({ is_active: false })
      .eq('id', createdMember.id)

    if (deactivateError) {
      console.error('❌ Team member deactivation failed:', deactivateError.message)
    } else {
      console.log('✅ Team member deactivated successfully')
    }

    // Test 6: Delete team member
    console.log('\n6. Deleting team member...')
    const { error: deleteError } = await supabase
      .from('teams')
      .delete()
      .eq('id', createdMember.id)

    if (deleteError) {
      console.error('❌ Team member deletion failed:', deleteError.message)
    } else {
      console.log('✅ Team member deleted successfully')
    }

    // Test 7: Check final team stats
    console.log('\n7. Final team statistics...')
    const { data: allTeams, error: statsError } = await supabase
      .from('teams')
      .select('category, is_active')

    if (statsError) {
      console.error('❌ Team stats failed:', statsError.message)
    } else {
      const stats = allTeams.reduce((acc, member) => {
        const key = `${member.category}-${member.is_active ? 'active' : 'inactive'}`
        acc[key] = (acc[key] || 0) + 1
        return acc
      }, {} as Record<string, number>)

      console.log('✅ Team statistics:')
      Object.entries(stats).forEach(([key, count]) =>
        console.log(`   - ${key}: ${count} members`)
      )
    }

    console.log('\n🎉 Team management test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testTeamManagement()