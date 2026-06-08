
import { NextResponse } from 'next/server';
import {supabase} from '../../../lib/supabaseClient';
import bcrypt from 'bcryptjs'; 

export async function POST(req) {
  try {
    const { email, password, name, phone } = await req.json();
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          email: email,
          password_hash: password_hash,
          name: name || null,   
          phone: phone || null  
        }
      ]);

    if (error) {
       
       if (error.code === '23505') {
          return NextResponse.json({ error: "An account with this email already exists." }, { status: 400 });
       }
       throw error;
    }

    return NextResponse.json({ message: "Signup successful! You can now log in." }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}