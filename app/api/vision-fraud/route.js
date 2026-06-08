import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
	try {
		const { base64Image, productName } = await req.json();

		// Remove data URL prefix if present
		const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");

		const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

		const prompt = `
      Act as a Fraud Detection Inspector for a premium D2C brand. 
      Analyze this image of a ${productName}.
      
      Tasks:
      1. Does it look like the actual product?
      2. Are there any signs this image is AI-generated, photoshopped, or downloaded from the internet?
      3. Check for specific details like tags, packaging, and surroundings to determine authenticity.
      
      You MUST output strictly in JSON format:
      {
        "fraud_score_percentage": number (0-100, where 100 is definitely fraud),
        "is_authentic": boolean,
        "reasoning": "string"
      }
    `;

		const result = await model.generateContent([
			prompt,
			{
				inlineData: {
					data: cleanBase64,
					mimeType: "image/jpeg",
				},
			},
		]);

		const response = await result.response;
		const text = response
			.text()
			.replace(/```json|```/g, "")
			.trim();

		return new Response(text, {
			headers: { "Content-Type": "application/json" },
		});
	} catch (error) {
		console.error("Vision Error:", error);
		return new Response(
			JSON.stringify({ error: "Failed to process image" }),
			{
				status: 500,
				headers: { "Content-Type": "application/json" },
			},
		);
	}
}
