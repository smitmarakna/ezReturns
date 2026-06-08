// app/api/auth/verify-otp/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req) {
  try {
    const { email, otp } = await req.json();

    const pendingData = db.otps[email];

    if (!pendingData) {
      return NextResponse.json({ error: "No OTP requested for this email" }, { status: 400 });
    }

    if (pendingData.otp !== otp) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    // OTP matches! Save the user
    db.users.push({
      email: email,
      password: pendingData.password, 
    });

    // Clear the OTP so it can't be reused
    delete db.otps[email];

    return NextResponse.json({ message: "Account verified and created successfully!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}