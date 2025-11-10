import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

async function testModuleCRUD() {
  console.log('🧪 Testing Module CRUD Operations...\n')

  try {
    // Test 1: Create a new module
    console.log('1. Creating new module...')
    const newModule = {
      slug: 'test-module-crud',
      title: 'Test Module CRUD',
      description: 'A test module for CRUD operations',
      category: 'Testing',
      fee: 500,
      team_size_min: 1,
      team_size_max: 3,
      is_active: true
    }

    const { data: createdModule, error: createError } = await supabase
      .from('modules')
      .insert(newModule)
      .select()
      .single()

    if (createError) {
      console.error('❌ Module creation failed:', createError.message)
      return
    }

    console.log('✅ Module created:', createdModule.title, '(ID:', createdModule.id + ')')

    // Test 2: Read/Update the module
    console.log('\n2. Updating module...')
    const updateData = {
      title: 'Updated Test Module CRUD',
      fee: 750,
      team_size_max: 4
    }

    const { data: updatedModule, error: updateError } = await supabase
      .from('modules')
      .update(updateData)
      .eq('id', createdModule.id)
      .select()
      .single()

    if (updateError) {
      console.error('❌ Module update failed:', updateError.message)
    } else {
      console.log('✅ Module updated:', updatedModule.title, 'Fee: Rs.' + updatedModule.fee)
    }

    // Test 3: Read all modules
    console.log('\n3. Reading all modules...')
    const { data: allModules, error: readError } = await supabase
      .from('modules')
      .select('*')
      .order('created_at', { ascending: false })

    if (readError) {
      console.error('❌ Module read failed:', readError.message)
    } else {
      console.log(`✅ Found ${allModules.length} modules:`)
      allModules.slice(0, 3).forEach(m => console.log(`   - ${m.title} (${m.category}) - Rs.${m.fee}`))
    }

    // Test 4: Delete the test module
    console.log('\n4. Deleting test module...')
    const { error: deleteError } = await supabase
      .from('modules')
      .delete()
      .eq('id', createdModule.id)

    if (deleteError) {
      console.error('❌ Module deletion failed:', deleteError.message)
    } else {
      console.log('✅ Module deleted successfully')
    }

    // Test 5: Validation - try to create invalid module
    console.log('\n5. Testing validation (should fail)...')
    const invalidModule = {
      slug: '', // Empty slug should fail
      title: '', // Empty title should fail
      category: 'Testing',
      fee: -100, // Negative fee should fail
      team_size_min: 5,
      team_size_max: 2 // Min > Max should fail
    }

    const { error: validationError } = await supabase
      .from('modules')
      .insert(invalidModule)

    if (validationError) {
      console.log('✅ Validation working - rejected invalid module:', validationError.message.split(',')[0])
    } else {
      console.log('⚠️ Validation not working - invalid module was accepted')
    }

    console.log('\n🎉 Module CRUD test completed!')

  } catch (error) {
    console.error('❌ Test failed:', error)
  }
}

testModuleCRUD()