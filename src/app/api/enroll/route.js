import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, phone, course, message } = await req.json();

    if (!name || !email || !phone || !course) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      console.error("Supabase environment variables not configured");
      return NextResponse.json({ error: "Configuration error" }, { status: 500 });
    }

    // Call Supabase REST API directly
    const response = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
      method: "POST",
      headers: {
        "apikey": supabaseAnonKey,
        "Authorization": `Bearer ${supabaseAnonKey}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        course,
        message,
        status: "pending"
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Supabase REST API Error:", errText);
      return NextResponse.json({ error: "Failed to save inquiry in database" }, { status: response.status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in API Route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
