import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    console.log('Testing RLS policy for business innovation ideas...');

    if (!supabaseAdmin) {
      return NextResponse.json({ error: 'Admin client not available' }, { status: 500 });
    }

    // Test if we can insert into business_innovation_ideas
    const testInsert = await (supabaseAdmin as any)
      .from('business_innovation_ideas')
      .insert({
        title: 'Test Idea',
        description: 'Test description',
        category: 'Test',
        difficulty: 'Beginner',
        tech_stack: ['test'],
        mentor_available: true,
        max_teams: 5
      });

    console.log('Test insert result:', testInsert);

    if (testInsert.error) {
      console.error('Insert failed:', testInsert.error);
      return NextResponse.json({
        error: 'RLS policy preventing inserts',
        details: testInsert.error
      }, { status: 500 });
    }

    // Clean up the test insert
    if (testInsert.data && Array.isArray(testInsert.data) && testInsert.data.length > 0) {
      await (supabaseAdmin as any)
        .from('business_innovation_ideas')
        .delete()
        .eq('id', testInsert.data[0].id);
    }

    return NextResponse.json({
      success: true,
      message: 'RLS policy allows admin inserts'
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}