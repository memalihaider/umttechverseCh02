import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function checkDatabaseSetup() {
  console.log('🔍 Checking database setup...\n')

  // Check if certificate columns exist
  try {
    const { data: columns, error } = await supabase
      .from('information_schema.columns')
      .select('column_name')
      .eq('table_name', 'registrations')
      .in('column_name', ['certificate_url', 'certificate_generated_at'])

    if (error) {
      console.error('❌ Error checking columns:', error.message)
    } else {
      const certColumns = columns?.map(c => c.column_name) || []
      console.log('📋 Certificate columns in registrations table:', certColumns)

      if (certColumns.includes('certificate_url') && certColumns.includes('certificate_generated_at')) {
        console.log('✅ Certificate columns are present')
      } else {
        console.log('❌ Certificate columns missing. Please run:')
        console.log('ALTER TABLE registrations ADD COLUMN certificate_url TEXT, ADD COLUMN certificate_generated_at TIMESTAMP WITH TIME ZONE;')
      }
    }
  } catch (err) {
    console.error('❌ Error checking columns:', err)
  }

  // Check for approved registrations
  try {
    const { data: registrations, error } = await supabase
      .from('registrations')
      .select('id, reg_uid, status, users:users(full_name), modules:modules(title)')
      .eq('status', 'approved')
      .limit(5)

    if (error) {
      console.error('❌ Error fetching registrations:', error.message)
    } else {
      console.log('\n📝 Approved registrations:')
      if (registrations && registrations.length > 0) {
        registrations.forEach(reg => {
          console.log(`- ID: ${reg.id}, UID: ${reg.reg_uid}, User: ${(reg as any).users?.full_name}, Module: ${(reg as any).modules?.title}`)
        })
        console.log('✅ Found approved registrations for testing')
      } else {
        console.log('❌ No approved registrations found. Please approve some registrations first.')
      }
    }
  } catch (err) {
    console.error('❌ Error fetching registrations:', err)
  }

  // Check storage bucket
  try {
    const { data: buckets, error } = await supabase.storage.listBuckets()

    if (error) {
      console.error('❌ Error checking storage:', error.message)
    } else {
      const certBucket = buckets?.find(b => b.name === 'certificates')
      if (certBucket) {
        console.log('✅ Certificates storage bucket exists')
      } else {
        console.log('❌ Certificates storage bucket missing. Please create it in Supabase Dashboard.')
      }
    }
  } catch (err) {
    console.error('❌ Error checking storage:', err)
  }
}

checkDatabaseSetup().catch(console.error)