// app/api/requests/all/route.js
import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabaseClient';
import { jwtVerify } from 'jose';

// Helper to get and encode the secret key (same as your login route)
const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not set.");
  }
  return new TextEncoder().encode(secret);
};

export async function GET(req) {
  try {
    // 1. Extract the JWT from the cookies
    const token = req.cookies.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized: No token found" }, { status: 401 });
    }

    // 2. Verify the token and extract the payload (which contains the email)
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userEmail = payload.email;

    console.log("useremail found",userEmail)

    // 3. Fetch requests, filtering strictly by the extracted email
    const { data, error } = await supabase
      .from('requests')
      .select('*')
      .eq('user_email', userEmail) // <-- MAKE SURE 'email' MATCHES YOUR DB COLUMN NAME
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ requests: data }, { status: 200 });
  } catch (error) {
    console.error("Fetch Orders Error:", error);
    
    // If jwtVerify fails (e.g., token is expired or tampered with), it throws an error
    return NextResponse.json({ error: "Unauthorized or failed to fetch requests" }, { status: 401 });
  }
}