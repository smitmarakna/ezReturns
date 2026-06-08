import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

// Risk calculation function
function calculateRiskScore(user) {
    const { total_orders, total_return, cod_orders, rto_count, fraud_flag } = user;

    if (!total_orders || total_orders === 0) return 0;

    const r = total_return / total_orders;
    const c = cod_orders / total_orders;
    const x = rto_count / total_orders;
    const f = fraud_flag ? 1 : 0;

    const w_r = 0.3;
    const w_c = 0.2;
    const w_x = 0.3;
    const w_f = 0.2;

    return Math.round((w_r * r + w_c * c + w_x * x + w_f * f) * 100);
}

// API Route Handler
export async function POST(req) {
    try {
        const { email } = await req.json(); // get email from request

        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        // Fetch user from Supabase by email
        const { data: user, error } = await supabase
            .from("users")
            .select("total_orders, total_return, cod_orders, rto_count, fraud_flag")
            .eq("email", email)
            .single();

        if (error || !user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Calculate risk score
        const riskScore = calculateRiskScore(user);

        // Create response and set cookie (same style as login route)
        const response = NextResponse.json({ riskScore }, { status: 200 });

        response.cookies.set({
            name: "riskScore",
            value: riskScore.toString(),
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });

        return response;
    } catch (err) {
        console.error("Risk Engine Error:", err);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
