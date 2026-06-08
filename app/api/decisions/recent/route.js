import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";

export const dynamic = 'force-dynamic'; // Ensure this doesn't cache statically

export async function GET() {
  try {
    // Fetch decisions and join with requests to get order_id and risk_score
    const { data: decisions, error } = await supabase
      .from("decisions")
      .select(`
        decision_id,
        decision_type,
        refund_amount,
        created_at,
        requests (
          order_id,
          risk_score
        )
      `)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;

    // Transform raw DB data into your "recentReturns" frontend format
    const formattedData = decisions.map((item) => {
      const riskVal = item.requests?.risk_score || 0;
      
      // Logic 1: Determine Risk Label
      let riskLabel = "Low";
      if (riskVal > 75) riskLabel = "High";
      else if (riskVal > 30) riskLabel = "Medium";

      // Logic 2: Format Decision String
      // Assuming DB stores 'approve', 'reject', 'review'
      let prettyDecision = "Manual Review";
      if (item.decision_type === 'approve') prettyDecision = "Auto-Approved";
      if (item.decision_type === 'reject') prettyDecision = "Blocked";

      // Logic 3: Financial Impact & Sentiment
      // If Blocked: Money Saved (Positive)
      // If Approved (Exchange): Revenue Retained (Positive)
      // If Review: Pending (Neutral)
      let impact = "neutral";
      let amountPrefix = "";
      
      if (prettyDecision === "Blocked") {
        impact = "positive";
        amountPrefix = "+";
      } else if (prettyDecision === "Auto-Approved") {
        impact = "positive"; // Assuming retained revenue via exchange
        amountPrefix = "+";
      }

      return {
        id: item.decision_id,
        orderId: item.requests?.order_id || "N/A",
        riskScore: riskLabel,
        aiDecision: prettyDecision,
        financialImpact: `${amountPrefix}₹${item.refund_amount || 0}`,
        impact: impact,
      };
    });

    return NextResponse.json(formattedData);

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to fetch decisions" }, { status: 500 });
  }
}