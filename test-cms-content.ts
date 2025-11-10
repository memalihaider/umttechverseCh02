import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testCMSContent() {
  console.log('🧪 Testing CMS Content Management...\n')

  try {
    // Test 1: Create new content
    console.log('1. Creating new content...')
    const newContent = {
      page: 'about',
      section: 'vision',
      title: 'Our Vision',
      content: 'To become Pakistan\'s leading technology event fostering innovation and collaboration.',
      is_active: true
    }

    const { data: createdContent, error: createError } = await supabase
      .from('content')
      .insert(newContent)
      .select()
      .single()

    if (createError) {
      console.error('❌ Content creation failed:', createError.message)
      return
    }

    console.log('✅ Content created:', createdContent.title, '(ID:', createdContent.id + ')')

    // Test 2: Update content
    console.log('\n2. Updating content...')
    const updateData = {
      title: 'Our Updated Vision',
      content: 'To become Pakistan\'s premier technology event fostering innovation, collaboration, and technological advancement.'
    }

    const { data: updatedContent, error: updateError } = await supabase
      .from('content')
      .update(updateData)
      .eq('id', createdContent.id)
      .select()
      .single()

    if (updateError) {
      console.error('❌ Content update failed:', updateError.message)
    } else {
      console.log('✅ Content updated:', updatedContent.title)
    }

    // Test 3: Read content by page
    console.log('\n3. Reading content by page...')
    const { data: homeContent, error: homeError } = await supabase
      .from('content')
      .select('*')
      .eq('page', 'home')
      .eq('is_active', true)

    if (homeError) {
      console.error('❌ Content read failed:', homeError.message)
    } else {
      console.log(`✅ Found ${homeContent.length} active home page content items:`)
      homeContent.forEach(c => console.log(`   - ${c.section}: ${c.title || 'No title'}`))
    }

    // Test 4: Read all content
    console.log('\n4. Reading all content...')
    const { data: allContent, error: allError } = await supabase
      .from('content')
      .select('*')
      .order('page')

    if (allError) {
      console.error('❌ All content read failed:', allError.message)
    } else {
      console.log(`✅ Found ${allContent.length} total content items`)
      const pageGroups = allContent.reduce((acc, item) => {
        acc[item.page] = (acc[item.page] || 0) + 1
        return acc
      }, {} as Record<string, number>)
      Object.entries(pageGroups).forEach(([page, count]) =>
        console.log(`   - ${page}: ${count} items`)
      )
    }

    // Test 5: Deactivate content
    console.log('\n5. Deactivating content...')
    const { error: deactivateError } = await supabase
      .from('content')
      .update({ is_active: false })
      .eq('id', createdContent.id)

    if (deactivateError) {
      console.error('❌ Content deactivation failed:', deactivateError.message)
    } else {
      console.log('✅ Content deactivated successfully')
    }

    // Test 6: Delete content
    console.log('\n6. Deleting content...')
    const { error: deleteError } = await supabase
      .from('content')
      .delete()
      .eq('id', createdContent.id)

    if (deleteError) {
      console.error('❌ Content deletion failed:', deleteError.message)
    } else {
      console.log('✅ Content deleted successfully')
    }

    console.log('\n🎉 CMS Content test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testCMSContent()