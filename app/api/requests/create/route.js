// app/api/requests/route.js
import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabaseClient';
import { jwtVerify } from 'jose';

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set.");
  return new TextEncoder().encode(secret);
};

export async function POST(req) {
  try {
    // 1. Extract the JWT from the cookies
    const token = req.cookies.get("auth_token")?.value;
    
    if (!token) {
      return NextResponse.json({ error: "Unauthorized: Please log in to create an order" }, { status: 401 });
    }ss

    // 2. Verify the token and securely extract the user's email
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const secureEmail = payload.email;

    // 3. Parse the remaining order details from the incoming request body
    const body = await req.json();
    
    // 4. Insert into the Supabase 'requests' table
    const { data, error } = await supabase
      .from('requests')
      .insert([
        {
          user_email: secureEmail,  
          reason: body.reason,
          image_url: body.image_url, 
          status: 'PENDING',
     
        }
      ])
      .select();

    if (error) throw error;

    return NextResponse.json({ success: true, request: data[0] }, { status: 201 });
  } catch (error) {
    console.error("Create Order Error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}