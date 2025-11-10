import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testSponsorManagement() {
  console.log('🧪 Testing Sponsor Management...\n')

  try {
    // Test 1: Create new sponsor
    console.log('1. Creating new sponsor...')
    const newSponsor = {
      name: 'Test Sponsor Inc.',
      tier: 'Gold',
      logo_url: 'https://example.com/logo.png',
      website_url: 'https://testsponsor.com',
      is_active: true
    }

    const { data: createdSponsor, error: createError } = await supabase
      .from('sponsors')
      .insert(newSponsor)
      .select()
      .single()

    if (createError) {
      console.error('❌ Sponsor creation failed:', createError.message)
      return
    }

    console.log('✅ Sponsor created:', createdSponsor.name, '(ID:', createdSponsor.id + ')')

    // Test 2: Update sponsor
    console.log('\n2. Updating sponsor...')
    const updateData = {
      tier: 'Platinum',
      website_url: 'https://updated-testsponsor.com'
    }

    const { data: updatedSponsor, error: updateError } = await supabase
      .from('sponsors')
      .update(updateData)
      .eq('id', createdSponsor.id)
      .select()
      .single()

    if (updateError) {
      console.error('❌ Sponsor update failed:', updateError.message)
    } else {
      console.log('✅ Sponsor updated:', updatedSponsor.name, '-', updatedSponsor.tier)
    }

    // Test 3: Read sponsors by tier
    console.log('\n3. Reading sponsors by tier...')
    const { data: platinumSponsors, error: tierError } = await supabase
      .from('sponsors')
      .select('*')
      .eq('tier', 'Platinum')
      .eq('is_active', true)

    if (tierError) {
      console.error('❌ Sponsor read by tier failed:', tierError.message)
    } else {
      console.log(`✅ Found ${platinumSponsors.length} active platinum sponsors:`)
      platinumSponsors.forEach(s => console.log(`   - ${s.name}`))
    }

    // Test 4: Read all active sponsors
    console.log('\n4. Reading all active sponsors...')
    const { data: activeSponsors, error: activeError } = await supabase
      .from('sponsors')
      .select('*')
      .eq('is_active', true)
      .order('tier')

    if (activeError) {
      console.error('❌ Active sponsors read failed:', activeError.message)
    } else {
      console.log(`✅ Found ${activeSponsors.length} active sponsors:`)
      const tierGroups = activeSponsors.reduce((acc, sponsor) => {
        acc[sponsor.tier] = (acc[sponsor.tier] || 0) + 1
        return acc
      }, {} as Record<string, number>)
      Object.entries(tierGroups).forEach(([tier, count]) =>
        console.log(`   - ${tier}: ${count} sponsors`)
      )
    }

    // Test 5: Deactivate sponsor
    console.log('\n5. Deactivating sponsor...')
    const { error: deactivateError } = await supabase
      .from('sponsors')
      .update({ is_active: false })
      .eq('id', createdSponsor.id)

    if (deactivateError) {
      console.error('❌ Sponsor deactivation failed:', deactivateError.message)
    } else {
      console.log('✅ Sponsor deactivated successfully')
    }

    // Test 6: Delete sponsor
    console.log('\n6. Deleting sponsor...')
    const { error: deleteError } = await supabase
      .from('sponsors')
      .delete()
      .eq('id', createdSponsor.id)

    if (deleteError) {
      console.error('❌ Sponsor deletion failed:', deleteError.message)
    } else {
      console.log('✅ Sponsor deleted successfully')
    }

    console.log('\n🎉 Sponsor management test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testSponsorManagement()