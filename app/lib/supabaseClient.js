// lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Make sure this name matches your .env.local exactly!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

console.log(supabaseUrl, supabaseKey);

if (!supabaseUrl || !supabaseKey) {
  console.error("Supabase environment variables are missing! Check your .env.local file.", supabaseUrl, supabaseKey);
}

export const supabase = createClient(supabaseUrl, supabaseKey);