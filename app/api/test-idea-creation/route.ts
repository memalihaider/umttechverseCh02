import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    console.log('Testing idea creation...');

    // Test data matching what the admin panel sends
    const testIdea = {
      title: 'Test Idea from API',
      description: 'This is a test idea created via API',
      category: 'FinTech',
      difficulty: 'Intermediate',
      tech_stack: ['React', 'Node.js'],
      mentor_available: true,
      max_teams: 5,
      is_active: true
    };

    console.log('Inserting idea:', testIdea);

    const { data, error } = await (supabaseAdmin as any)
      .from('business_innovation_ideas')
      .insert([testIdea])
      .select();

    console.log('Supabase response:', { data, error });

    if (error) {
      console.error('Insert error:', error);
      return NextResponse.json({
        error: error.message,
        details: error,
        code: error.code
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data,
      message: 'Idea created successfully'
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}