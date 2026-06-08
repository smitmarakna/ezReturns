/**
 * Generates a random customer risk score between 1-10
 * Weighted to favor medium risk (5-7) for realistic testing
 *
 * Distribution:
 * - 15% chance: Low risk (1-4)
 * - 70% chance: Medium risk (5-7) ← Most common
 * - 15% chance: High risk (8-10)
 */
export function generateRandomRiskScore() {
	const random = Math.random();

	if (random < 0.15) {
		// 15% chance: Low risk (1-4)
		return Math.floor(Math.random() * 4) + 1;
	} else if (random < 0.85) {
		// 70% chance: Medium risk (5-7) - Most likely
		return Math.floor(Math.random() * 3) + 5;
	} else {
		// 15% chance: High risk (8-10)
		return Math.floor(Math.random() * 3) + 8;
	}
}

/**
 * Returns the risk category based on score
 */
export function getRiskCategory(score) {
	if (score <= 4) return "low";
	if (score <= 7) return "medium";
	return "high";
}
