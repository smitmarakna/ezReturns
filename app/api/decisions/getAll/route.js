// app/api/decisions/all/route.js
import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabaseClient';
import { jwtVerify } from 'jose';

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set.");
  return new TextEncoder().encode(secret);
};

export async function GET(req) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userEmail = payload.email;

    // Use Supabase Join: Fetch decisions where the linked request has the user's email
    const { data, error } = await supabase
      .from('decisions')
      .select(`
        *,
        requests!inner(user_email)
      `)
      .eq('requests.user_email', userEmail)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ decisions: data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}