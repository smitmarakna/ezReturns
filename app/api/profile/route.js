import { NextResponse } from "next/server";
import { supabase } from '../../lib/supabaseClient'

import { jwtVerify } from "jose";

// Helper to get secret key
const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return new TextEncoder().encode(secret);
};

export async function GET(req) {
  try {
    // 1. Get the token from cookies
    const token = req.cookies.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Verify token to get user email
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userEmail = payload.email;

    // 3. Fetch user details from Supabase
    // We select specific fields to avoid sending sensitive data like password_hash back to client
    const { data: user, error } = await supabase
      .from("users")
      .select("name, email, phone, created_at") 
      .eq("email", userEmail)
      .single();

    if (error) {
      console.error("Supabase Error:", error);
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user }, { status: 200 });

  } catch (error) {
    console.error("Profile Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}