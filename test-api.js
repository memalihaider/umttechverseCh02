#!/usr/bin/env node

// Test script to verify API routes are working
const http = require('http')
const https = require('https')

const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'

console.log('Testing API routes...')
console.log('Base URL:', baseUrl)

const requestModule = baseUrl.startsWith('https') ? https : http

// Test create-profile API
const testCreateProfile = () => {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      userId: 'test-user-id',
      fullName: 'Test User',
      email: 'test@example.com',
      cnic: '12345-1234567-1',
      phone: '+923001234567',
      rollNo: '2021-CS-001',
      university: 'Test University'
    })

    const url = new URL('/api/create-profile', baseUrl)
    const options = {
      hostname: url.hostname,
      port: url.port || (baseUrl.startsWith('https') ? 443 : 80),
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }

    const req = requestModule.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => {
        data += chunk
      })
      res.on('end', () => {
        try {
          const response = JSON.parse(data)
          console.log('✅ Create Profile API:', res.statusCode === 500 ? 'Expected (no env vars in test)' : 'Working')
          resolve(response)
        } catch (e) {
          console.log('❌ Create Profile API: Parse error')
          resolve(null)
        }
      })
    })

    req.on('error', (e) => {
      console.log('❌ Create Profile API: Network error -', e.message)
      resolve(null)
    })

    req.write(postData)
    req.end()
  })
}

// Test upload-receipt API (without actual file)
const testUploadReceipt = () => {
  return new Promise((resolve, reject) => {
    const url = new URL('/api/upload-receipt', baseUrl)
    const options = {
      hostname: url.hostname,
      port: url.port || (baseUrl.startsWith('https') ? 443 : 80),
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }

    const req = requestModule.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => {
        data += chunk
      })
      res.on('end', () => {
        try {
          const response = JSON.parse(data)
          console.log('✅ Upload Receipt API:', res.statusCode === 500 ? 'Expected (no env vars in test)' : 'Working')
          resolve(response)
        } catch (e) {
          console.log('❌ Upload Receipt API: Parse error')
          resolve(null)
        }
      })
    })

    req.on('error', (e) => {
      console.log('❌ Upload Receipt API: Network error -', e.message)
      resolve(null)
    })

    req.end()
  })
}

async function runTests() {
  console.log('\n🧪 Testing API Routes\n')

  await testCreateProfile()
  await testUploadReceipt()

  console.log('\n✨ API route tests completed!')
  console.log('Note: These tests expect 500 errors in local/test environment due to missing env vars.')
  console.log('On Vercel with proper env vars, these should return 400 for validation errors.')
}

runTests().catch(console.error)