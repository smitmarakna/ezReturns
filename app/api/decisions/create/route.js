import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";
import { jwtVerify } from "jose";

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set.");
  return new TextEncoder().encode(secret);
};

export async function POST(req) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userEmail = payload.email;

    const body = await req.json();
    const {
      req_id,
      decision_type,
      refund_amount,
      exchange_offered,
      manual_review,
      confidence_score,
      logistics_cost,
    } = body;

    const { data: requestCheck, error: checkError } = await supabase
      .from("requests")
      .select("req_id")
      .eq("req_id", req_id)
      .eq("user_email", userEmail)
      .single();

    if (checkError || !requestCheck) {
      return NextResponse.json(
        { error: "Unauthorized: You do not own this request" },
        { status: 403 },
      );
    }

    const { data, error } = await supabase
      .from("decisions")
      .insert([
        {
          req_id,
          decision_type,
          refund_amount,
          exchange_offered,
          manual_review,
          confidence_score,
          logistics_cost,
        },
      ])
      .select();

    if (error) throw error;

    return NextResponse.json(
      { success: true, decision: data[0] },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
