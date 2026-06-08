import { GoogleGenerativeAI } from "@google/generative-ai";
import nodemailer from "nodemailer";
import { jwtVerify } from "jose";

const getJwtSecretKey = () => {
	const secret = process.env.JWT_SECRET;
	if (!secret) {
		throw new Error("JWT_SECRET environment variable is not set.");
	}
	return new TextEncoder().encode(secret);
};

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
	const token = req.cookies.get("auth_token")?.value;
	const riskScore = req.cookies.get("risk_score")?.value;
	let extractedRiskScore = 5;

	if (token) {
		try {
			const { payload } = await jwtVerify(token, getJwtSecretKey());
			extractedRiskScore = payload.riskScore || 5;
		} catch (error) {
			console.error("JWT verification failed:", error);
		}
	}

	try {
		const { history, userInput, productContext } = await req.json();
		const firstUserIndex = history.findIndex((msg) => msg.role === "user");

		// 2. Create a clean history array starting only from that first user message
		const cleanHistory =
			firstUserIndex !== -1 ?
				history.slice(firstUserIndex).map((msg) => ({
					role: msg.role === "bot" ? "model" : "user",
					parts: [{ text: msg.content || "" }], // Added fallback empty string just in case
				}))
			:	[];
		const systemPrompt = `
			You are an intelligent D2C Returns Agent for "Openleaf". 
			Context: The user is returning a ${productContext?.productName || "product"}.
			Customer Risk Score: ${riskScore || extractedRiskScore || productContext?.riskScore || 5} / 10 (1 = Safest, 10 = Highest Risk of Fraud/Abuse).

			--- IMAGE ANALYSIS DATA ---
			Image Uploaded: ${productContext?.hasImage ? "Yes" : "No"}
			Is Authentic: ${productContext?.analysis?.is_authentic ?? "N/A"}
			Damage Detected: ${productContext?.analysis?.damage_status ?? "N/A"}
			AI Verdict: ${productContext?.analysis?.verdict ?? "N/A"}
			---------------------------

			Instructions:
			1. If 'Image Uploaded' is Yes, and 'Is Authentic' is false, inform the user that the image failed security checks and flag the return for manual review. Do not offer any resolution.
			2. If 'Is Authentic' is true, ask follow-up questions about the specific damage detected. Ask 2-3 questions to understand the cause of the issue.
			3. Once you have enough context from the user's answers, you must decide the final outcome based on the Customer Risk Score AND their answers:
			   - If Risk Score is 1-4: Offer both 'Exchange' and 'Refund'. (action_type: "full_options")
			   - If Risk Score is 5-7 OR the user's answers seem slightly suspicious (e.g., sizing issue but ordered 3 sizes): Offer ONLY an 'Exchange'. Do not allow a refund. (action_type: "exchange_only")
			   - If Risk Score is 8-10 OR the user is highly suspicious/abusive: Reject auto-approval and forward the ticket to the Admin Dashboard. (action_type: "admin_review")
			4. Always output in strict JSON.

			JSON Schema:
			{
			"reply_text": "string",
			"suggested_options": ["array of strings (keep empty if asking an open-ended question)"],
			"action_type": "none" | "full_options" | "exchange_only" | "admin_review",
			"disable_input": boolean
			}
			`;

		const model = genAI.getGenerativeModel({
			model: "gemini-2.5-flash",
			systemInstruction: {
				parts: [{ text: systemPrompt }],
				// role: "system",
			},
			generationConfig: { responseMimeType: "application/json" },
		});

		const chat = model.startChat({
			history: cleanHistory,
			// systemInstruction: systemPrompt,
		});

		const result = await chat.sendMessage(userInput);
		const response = await result.response;
		const text = response.text();

		// const { payload } = await jwtVerify(token, getJwtSecretKey());
		// const userEmail = payload.email;

		//  const transporter = nodemailer.createTransport({
		// 	  service: "gmail",
		// 	  auth: {
		// 	  user: process.env.EMAIL_USER,
		// 	  pass: process.env.EMAIL_PASSWORD,
		// 	  },
		// 	});

		// 	// Send the email
		// 	await transporter.sendMail({
		// 	  from: `RetentionX App <${process.env.EMAIL_USER}>`,
		// 	  to: userEmail,
		// 	  subject: "Your request response",
		// 	  text: `Your response is : ${text }`,
		// 	});

		console.log("Raw API Response:", text);
		return new Response(text, {
			headers: { "Content-Type": "application/json" },
		});
	} catch (error) {
		console.error("Chat Error:", error);
		return new Response(
			JSON.stringify({ error: "Failed to process chat" }),
			{
				status: 500,
				headers: { "Content-Type": "application/json" },
			},
		);
	}
}
