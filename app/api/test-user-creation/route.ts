import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  try {
    console.log('Testing user profile creation with admin client...');

    // Use service role client which bypasses RLS
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    // Test creating a user profile using admin client
    const testUser = {
      id: '550e8400-e29b-41d4-a716-446655440000', // Fake UUID for testing
      full_name: 'Test User',
      cnic: '99999-9999999-9', // Unique CNIC for testing
      phone: '+1234567890',
      roll_no: 'TEST001',
      university: 'Test University',
      role: 'user' as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    console.log('Testing admin client with user profile creation...');
    const { data: testData, error: testError } = await supabaseAdmin
      .from('users')
      .insert([testUser])
      .select();

    if (testError) {
      console.error('Admin client test failed:', testError);
      return NextResponse.json({
        error: 'Admin client cannot create user profiles - RLS policy issue',
        details: testError
      }, { status: 500 });
    }

    console.log('Admin client works for user creation, cleaning up test record...');

    // Clean up the test record
    if (testData && testData[0]) {
      await supabaseAdmin
        .from('users')
        .delete()
        .eq('id', testData[0].id);
    }

    return NextResponse.json({
      success: true,
      message: 'Admin client can create user profiles. RLS policies are working correctly for admin operations.',
      testResult: testData
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}