import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabaseClient';

export async function GET(req) {
  try {
    // Get email from URL query params: /api/requests/user?email=test@test.com
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('requests')
      .select('*')
      .eq('user_email', email)
      .order('created_at', { ascending: false }); // Newest first

    if (error) throw error;

    return NextResponse.json({ requests: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}