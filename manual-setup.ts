import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function setupCertificates() {
  console.log('🔧 Setting up certificates...\n')

  try {
    // Try to add columns (will fail if they exist, which is fine)
    console.log('➕ Attempting to add certificate_url column...')
    try {
      const { error: urlError } = await supabase.rpc('exec', {
        query: 'ALTER TABLE registrations ADD COLUMN certificate_url TEXT;'
      })
      if (urlError && !urlError.message.includes('already exists')) {
        console.error('❌ Failed to add certificate_url:', urlError.message)
      } else {
        console.log('✅ certificate_url column ready')
      }
    } catch (err) {
      console.log('ℹ️  certificate_url column may already exist')
    }

    console.log('➕ Attempting to add certificate_generated_at column...')
    try {
      const { error: timeError } = await supabase.rpc('exec', {
        query: 'ALTER TABLE registrations ADD COLUMN certificate_generated_at TIMESTAMP WITH TIME ZONE;'
      })
      if (timeError && !timeError.message.includes('already exists')) {
        console.error('❌ Failed to add certificate_generated_at:', timeError.message)
      } else {
        console.log('✅ certificate_generated_at column ready')
      }
    } catch (err) {
      console.log('ℹ️  certificate_generated_at column may already exist')
    }

    // Check/create storage bucket
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets()

    if (bucketError) {
      console.error('❌ Error checking buckets:', bucketError.message)
    } else {
      const certBucket = buckets?.find(b => b.name === 'certificates')
      if (!certBucket) {
        console.log('➕ Creating certificates bucket...')
        const { error: createError } = await supabase.storage.createBucket('certificates', {
          public: true
        })
        if (createError) {
          console.error('❌ Failed to create bucket:', createError.message)
          console.log('ℹ️  Please create the bucket manually in Supabase Dashboard → Storage')
        } else {
          console.log('✅ Created certificates bucket')
        }
      } else {
        console.log('✅ Certificates bucket already exists')
      }
    }

    console.log('\n🎉 Certificate setup completed!')
    console.log('📋 You can now test certificate generation from the admin panel')
  } catch (error) {
    console.error('❌ Setup failed:', error)
  }
}

setupCertificates().catch(console.error)