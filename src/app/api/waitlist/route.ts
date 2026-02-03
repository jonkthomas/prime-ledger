import { NextRequest, NextResponse } from "next/server";

interface WaitlistEntry {
  name: string;
  email: string;
  company: string;
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company } = body;

    // Validate required fields
    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    // Create waitlist entry
    const entry: WaitlistEntry = {
      name,
      email,
      company,
      timestamp: new Date().toISOString(),
    };

    // In a real implementation, you would:
    // 1. Store this in a database (Supabase, PlanetScale, etc.)
    // 2. Send a confirmation email
    // 3. Add to a CRM or marketing automation tool

    // For now, just log the entry
    console.log("New waitlist entry:", entry);

    // Simulate a small delay to show loading state
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "Successfully joined the waitlist",
        data: { email },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Waitlist submission error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "Waitlist API - POST to submit entry" },
    { status: 200 },
  );
}
