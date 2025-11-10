/**
 * Environment Variables Check
 * Verifies that all required environment variables are set
 */

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

const requiredVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SENDGRID_API_KEY'
]

const optionalVars = [
  'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
  'NEXT_PUBLIC_APP_URL',
  'SENDGRID_FROM_EMAIL'
]

console.log('🔍 Checking Environment Variables...\n')

let missingRequired = []
let missingOptional = []

// Check required variables
console.log('📋 Required Variables:')
requiredVars.forEach(varName => {
  if (process.env[varName]) {
    console.log(`   ✅ ${varName}: Set`)
  } else {
    console.log(`   ❌ ${varName}: Missing`)
    missingRequired.push(varName)
  }
})

console.log('\n📋 Optional Variables:')
optionalVars.forEach(varName => {
  if (process.env[varName]) {
    console.log(`   ✅ ${varName}: Set`)
  } else {
    console.log(`   ⚠️  ${varName}: Not set (optional)`)
    missingOptional.push(varName)
  }
})

console.log('\n📊 Summary:')
console.log(`   Required: ${requiredVars.length - missingRequired.length}/${requiredVars.length} set`)
console.log(`   Optional: ${optionalVars.length - missingOptional.length}/${optionalVars.length} set`)

if (missingRequired.length > 0) {
  console.log('\n❌ Missing required environment variables:')
  missingRequired.forEach(varName => {
    console.log(`   - ${varName}`)
  })
  console.log('\n💡 Add these to your .env.local file or deployment environment')
  process.exit(1)
} else {
  console.log('\n✅ All required environment variables are set!')
  if (missingOptional.length > 0) {
    console.log('\n⚠️  Consider setting optional variables for full functionality:')
    missingOptional.forEach(varName => {
      console.log(`   - ${varName}`)
    })
  }
}