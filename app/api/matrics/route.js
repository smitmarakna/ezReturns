import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('metrics')
      .select('*')
      .eq('id', 1)
      .single(); // Get the single row

    if (error) throw error;

    return NextResponse.json({ statistics: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}