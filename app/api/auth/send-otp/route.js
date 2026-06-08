// app/api/auth/send-otp/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db } from "../../../lib/db";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // Check if user already exists
    const existingUser = db.users.find((u) => u.email === email);
    if (existingUser) {
      return NextResponse.json({ error: "User already exists. Please login." }, { status: 400 });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP and pending password temporarily
    db.otps[email] = { otp, password };
    console.log("DEBUG ENV VARIABLES:");
    console.log("USER:", process.env.EMAIL_USER);
    console.log("PASS:", process.env.EMAIL_PASSWORD ? "Password exists" : "PASSWORD IS UNDEFINED");

    // Configure Nodemailer (Use your real Gmail for the demo)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Send the email
    await transporter.sendMail({
      from: `RetentionX App <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Signup Verification Code",
      text: `Your OTP for signup is: ${otp}`,
    });

    return NextResponse.json({ message: "OTP sent successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}