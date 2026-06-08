# Image Verification System

## Architecture Overview

This returns chat interface uses an external microservice for AI-generated image detection instead of building our own model.

### Flow

1. **User uploads photo** → Drag-and-drop interface
2. **Frontend** → Sends file as FormData to `/api/verify-image`
3. **API Route** → Uploads to Cloudinary, gets secure URL
4. **External Service** → Calls `https://image-authentication-service.onrender.com/analyze?url={cloudinary_url}`
5. **Response** → Returns authentication result to frontend
6. **UI** → Shows either:
    - ✅ Success + Exchange/Refund options (if authentic)
    - 🚨 Fraud warning + manual review flag (if AI-generated)

### Environment Variables

Required in `.env.local`:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Files

- `/app/api/verify-image/route.ts` - API endpoint for image verification
- `/app/orders/[orderId]/page.tsx` - Returns chat UI with photo upload

### External Microservice Contract

**Endpoint:** `GET https://image-authentication-service.onrender.com/analyze?url={encoded_url}`

**Expected Response:**

```json
{
  "is_ai_generated": boolean,
  "confidence": number,
  "metadata": { ... }
}
```

### Dependencies

- `cloudinary` - Image hosting and CDN
- `next` - Framework
- `framer-motion` - UI animations
