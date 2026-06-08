import { NextResponse } from 'next/server';
import { supabase } from  '../../lib/supabaseClient';

export async function GET() {
  try {
    // Attempt to fetch the single row from your metrics table
    const { data, error } = await supabase
      .from('metrics')
      .select('*')
      .limit(1);

    // If Supabase returns an error, jump to the catch block
    if (error) throw error;

    // If successful, return a happy response with the data
    return NextResponse.json({
      status: "Success! Database connected 🎉",
      data: data
    }, { status: 200 });

  } catch (error) {
    // If it fails, print the exact error message so you can fix it
    return NextResponse.json({
      status: "Connection Failed ❌",
      error: error.message
    }, { status: 500 });
  }
}