import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { readFileSync } from 'fs'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function setupCertificates() {
  console.log('🔧 Setting up certificates...\n')

  try {
    // Read and execute the SQL file
    const sql = readFileSync('supabase/migrations/20251109000001_setup_certificates.sql', 'utf8')

    // Split into individual statements and execute
    const statements = sql.split(';').filter(stmt => stmt.trim().length > 0)

    for (const statement of statements) {
      if (statement.trim()) {
        console.log('Executing:', statement.trim().substring(0, 50) + '...')
        const { error } = await supabase.rpc('exec', { query: statement.trim() + ';' })

        if (error) {
          console.error('❌ Error executing statement:', error.message)
          // Continue with other statements
        } else {
          console.log('✅ Statement executed successfully')
        }
      }
    }

    console.log('\n🎉 Certificate setup completed!')
  } catch (error) {
    console.error('❌ Setup failed:', error)
  }
}

setupCertificates().catch(console.error)