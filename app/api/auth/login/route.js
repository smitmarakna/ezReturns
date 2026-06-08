import { NextResponse } from "next/server";
// FIX 1: Import 'supabase' (the instance) instead of 'createClient'
import { supabase } from "../../../lib/supabaseClient";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import {
	generateRandomRiskScore,
	getRiskCategory,
} from "@/lib/generateRiskScore";

const getJwtSecretKey = () => {
	const secret = process.env.JWT_SECRET;
	if (!secret) {
		throw new Error("JWT_SECRET environment variable is not set.");
	}
	return new TextEncoder().encode(secret);
};

export async function POST(req) {
	try {
		const { email, password } = await req.json();

		// FIX 2: Remove the manual createClient() code here.
		// The 'supabase' imported at the top is already initialized and ready to use.

		const { data: user, error } = await supabase
			.from("users")
			.select("*")
			.eq("email", email)
      .single();
    
    console.log("user",user)

      console.log("User found:", user);
    if (error || !user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

		const isPasswordValid = await bcrypt.compare(
			password,
			user.password_hash,
    );
    
    console.log("isPasswordValid",isPasswordValid)

		if (!isPasswordValid) {
			return NextResponse.json(
				{ error: "Invalid email or password" },
				{ status: 401 },
			);
		}

		// Generate random risk score (mostly medium risk 5-7)
		const riskScore = generateRandomRiskScore();
		const riskCategory = getRiskCategory(riskScore);

    console.log("riskScore",riskScore)
    console.log("riskCategory", riskCategory)

    console.log(
			`🎲 Generated Risk Score for ${user.email}: ${riskScore}/10 (${riskCategory.toUpperCase()} RISK)`,
		);

		const token = await new SignJWT({
			userId: user.id,
			email: user.email,
			riskScore: riskScore,
		})
			.setProtectedHeader({ alg: "HS256" })
			.setIssuedAt()
			.setExpirationTime("2h")
			.sign(getJwtSecretKey());

    console.log("token",token)
		const response = NextResponse.json(
			{ message: "Login successful!" },
			{ status: 200 },
		);

		response.cookies.set({
			name: "auth_token",
			value: token,
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "strict",
			maxAge: 60 * 60 * 2,
			path: "/",
		});

		return response;
	} catch (error) {
		console.error("Login Error:", error);
		return NextResponse.json({ error: "Login failed" }, { status: 500 });
	}
}
