import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from 'jose';

// Configure Cloudinary
cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});


export async function POST(req: NextRequest) {
	try {
		// Step 1: Verify JWT and extract user email
		const token = req.cookies.get("auth_token")?.value;

		if (!token) {
			return NextResponse.json(
				{ error: "Unauthorized: Please log in to upload images" },
				{ status: 401 }
			);
		}

		const { payload } = await jwtVerify(token, getJwtSecretKey());
		const userEmail = payload.email as string;

		// Step 2: Extract the file from FormData
		const formData = await req.formData();
		const file = formData.get("file") as File;
		console.log("Received file:", file);
		console.log("\n\n\n\n");
		console.log("formData:", formData);

		if (!file) {
			return NextResponse.json(
				{ error: "No file provided" },
				{ status: 400 },
			);
		}

		// Convert file to buffer for Cloudinary upload
		const bytes = await file.arrayBuffer();
		const buffer = Buffer.from(bytes);

		// Step 2: Upload to Cloudinary
		const uploadResult = await new Promise<any>((resolve, reject) => {
			const uploadStream = cloudinary.uploader.upload_stream(
				{
					folder: "return_verifications",
					resource_type: "auto",
				},
				(error, result) => {
					if (error) reject(error);
					else resolve(result);
				},
			);
			uploadStream.end(buffer);
		});

		const cloudinaryUrl = uploadResult.secure_url;




		if (!cloudinaryUrl) {
			return NextResponse.json(
				{ error: "Failed to upload image to Cloudinary" },
				{ status: 500 },
			);
		}

		// Step 3: Call the external microservice with timeout
		const analysisUrl = `https://image-authentication-service.onrender.com/analyze?url=${encodeURIComponent(
			cloudinaryUrl,
		)}`;

		console.log("Calling external analysis service:", analysisUrl);

		let analysisResponse;
		try {
			// Add 30 second timeout for the external service
			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), 30000);

			analysisResponse = await fetch(analysisUrl, {
				method: "GET",
				headers: {
					"Content-Type": "application/json",
				},
				signal: controller.signal,
			});

			clearTimeout(timeoutId);

			console.log("External API response status:", analysisResponse.status);
			console.log("External API response OK:", analysisResponse.ok);

			if (!analysisResponse.ok) {
				const errorText = await analysisResponse.text();
				console.error("External API error response:", errorText);
				return NextResponse.json(
					{
						error: "External verification service failed",
						statusCode: analysisResponse.status,
						details: errorText,
					},
					{ status: 500 },
				);
			}

		} catch (fetchError) {
			console.error("⚠️ External API fetch error:", fetchError);
			console.warn("⚠️ Using mock AI data for testing - External service is unavailable");

			// FALLBACK: Use mock AI response when external service fails
			// This allows you to test the rest of the workflow
			analysisResponse = {
				ok: true,
				json: async () => ({
					is_authentic: true,
					is_damaged: true,
					damage_score: 0.65,
					confidence_score: 0.85,
					reason: "[MOCK DATA - External service unavailable] Authentic product with moderate damage",
					ai_generated: false,
				})
			} as any;
		}

		// Step 4: Return the analysis result
		const analysisData = await analysisResponse.json();

		console.log("Analysis data:", analysisData);

		return NextResponse.json({
			success: true,
			cloudinaryUrl,
			analysis: analysisData,
		});
	} catch (error) {
		console.error("=== IMAGE VERIFICATION ERROR ===");
		console.error("Error:", error);
		console.error(
			"Error message:",
			error instanceof Error ? error.message : "Unknown error",
		);
		console.error(
			"Error stack:",
			error instanceof Error ? error.stack : undefined,
		);

		return NextResponse.json(
			{
				error: "Failed to verify image",
				details:
					error instanceof Error ? error.message : "Unknown error",
			},
			{ status: 500 },
		);
	}
}
function getJwtSecretKey() {
	const secret = process.env.JWT_SECRET;
	if (!secret) {
		throw new Error("JWT_SECRET environment variable is not set.");
	}
	return new TextEncoder().encode(secret);
}
