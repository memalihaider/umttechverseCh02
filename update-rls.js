import { supabaseAdmin } from './lib/supabase';
import fs from 'fs';

async function updateRLSPolicy() {
  try {
    console.log('Updating RLS policy for business innovation ideas...');

    // Read the SQL file
    const sql = fs.readFileSync('./update-rls-policy.sql', 'utf8');

    // Execute the SQL using the admin client
    const { error } = await supabaseAdmin.rpc('exec_sql', { sql });

    if (error) {
      console.error('Error updating RLS policy:', error);
      process.exit(1);
    }

    console.log('RLS policy updated successfully!');
  } catch (error) {
    console.error('Script error:', error);
    process.exit(1);
  }
}

updateRLSPolicy();