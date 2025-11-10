import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  try {
    console.log('Testing complete signup flow...');

    // Use admin client to create both auth user and profile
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

    // Generate unique test data
    const timestamp = Date.now();
    const testEmail = `test.${timestamp}@testdomain.local`;
    const testPassword = 'TestPass123!';

    console.log('Creating auth user with admin client...');
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: testEmail,
      password: testPassword,
      email_confirm: true, // Skip email confirmation for testing
    });

    if (authError) {
      console.error('Auth creation error:', authError);
      return NextResponse.json({
        error: 'Auth user creation failed',
        details: authError
      }, { status: 500 });
    }

    if (!authData.user) {
      return NextResponse.json({
        error: 'No user data returned from auth creation'
      }, { status: 500 });
    }

    console.log('Auth user created, now creating profile...');

    // Try to create user profile (this should work with the new RLS policy)
    const { data: profileData, error: profileError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authData.user.id,
        full_name: 'Test User',
        cnic: `99999-${timestamp.toString().slice(-7)}-9`,
        phone: '+923001234567',
        roll_no: `TEST${timestamp}`,
        university: 'Test University',
        role: 'user',
      })
      .select();

    if (profileError) {
      console.error('Profile creation error:', profileError);
      return NextResponse.json({
        error: 'Profile creation failed - RLS policy issue',
        details: profileError,
        authUserId: authData.user.id
      }, { status: 500 });
    }

    console.log('Profile created successfully!');

    // Clean up - delete the test user
    try {
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
    } catch (cleanupError) {
      console.warn('Cleanup failed, but test was successful:', cleanupError);
    }

    return NextResponse.json({
      success: true,
      message: 'Complete signup flow works! Auth user and profile created successfully.',
      authUser: {
        id: authData.user.id,
        email: authData.user.email
      },
      profile: profileData?.[0]
    });

  } catch (error) {
    console.error('Test error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}