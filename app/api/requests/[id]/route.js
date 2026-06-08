// app/api/requests/[id]/route.js
import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabaseClient';
import { jwtVerify } from 'jose';

// Helper to get and encode the secret key
const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set.");
  return new TextEncoder().encode(secret);
};

export async function GET(req, { params }) {
  try {
    const { id } = await params; // Extract req_id from the URL

    // 1. Extract and verify the JWT from cookies
    const token = req.cookies.get("auth_token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized: No token found" }, { status: 401 });
    }

    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userEmail = payload.email;

    // 2. Fetch the specific request 
    // We filter by BOTH 'req_id' AND 'user_email' to ensure ownership
    const { data: requestData, error: reqError } = await supabase
      .from('requests')
      .select('*')
      .eq('req_id', id)
      .eq('user_email', userEmail) // <-- Security check: user can only see their own orders
      .single();

    if (reqError || !requestData) {
      return NextResponse.json({ error: "Request not found or unauthorized" }, { status: 404 });
    }

    // 3. Fetch the decision details linked to it
    const { data: decisionData } = await supabase
      .from('decisions')
      .select('*')
      .eq('req_id', id)
      .single();

    return NextResponse.json({ 
      request: requestData,
      decision: decisionData || null 
    }, { status: 200 });

  } catch (error) {
    console.error("Fetch Single Request Error:", error);
    return NextResponse.json({ error: "Unauthorized or server error" }, { status: 401 });
  }
}