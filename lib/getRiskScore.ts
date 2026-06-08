export interface UserStats {
    total_orders: number;
    total_return: number;
    cod_orders: number;
    rto_count: number;
    fraud_flag: boolean;
}

/**
 * Calculates a deterministic risk score (1-10) based on actual user history.
 * Weighted heavily against RTOs on COD orders to protect brand margins.
 */
export function calculateRiskScore(user: UserStats): number {
    // 1. Immediate Blacklist Condition
    if (user.fraud_flag) {
        return 10;
    }

    let score = 1; // Baseline safe score for brand new, clean accounts

    // 2. Return Rate Penalty (Adds up to +4 points)
    // Punishes serial returners who buy just to try on and send back
    if (user.total_orders > 0) {
        const returnRate = user.total_return / user.total_orders;
        score += (returnRate * 4);
    }

    // 3. RTO (Return to Origin) Penalty (Adds up to +5 points)
    // RTOs on COD orders cost the business forward + reverse shipping with 0 revenue.
    // This is the most financially damaging metric, so it carries the most weight.
    if (user.cod_orders > 0) {
        const rtoRate = user.rto_count / user.cod_orders;
        score += (rtoRate * 5); 
    }

    // 4. Low Order History / High Risk Penalty (Adds +2 points)
    // If it's a new account (<= 2 orders) but they ALREADY have an RTO, 
    // they are highly suspicious and likely creating dummy accounts.
    if (user.total_orders > 0 && user.total_orders <= 2 && user.rto_count > 0) {
        score += 2;
    }

    // 5. Cap the final score between 1 and 10 and round to nearest whole number
    return Math.min(10, Math.max(1, Math.round(score)));
}


export function getRiskCategory(score: number): "low" | "medium" | "high" {
    if (score <= 4) return "low";
    if (score <= 7) return "medium";
    return "high";
}