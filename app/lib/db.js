// lib/db.js

// We use the 'global' object so Next.js doesn't reset your OTPs 
// every time the development server hot-reloads.

global.users = global.users || []; // Temporary array for users (if not using Supabase yet)
global.otps = global.otps || {};   // Temporary object to store OTPs: { "email@test.com": { otp: "123456", password: "pwd" } }

export const db = {
  users: global.users,
  otps: global.otps,
};