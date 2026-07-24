import { NextResponse } from "next/server";

// NOTE: This is an in-memory store for demo purposes only.
// It resets on every serverless cold start / redeploy on Vercel.
// In a real app this would write to a database (Postgres, MongoDB, Airtable, etc.).
let leads = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, teamSize, message } = body || {};

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "Name, email, and company are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      teamSize: teamSize || "not specified",
      message: message || "",
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);
    console.log("New enterprise lead captured:", lead);

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid request. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Simple endpoint to view leads captured during this server session (demo only).
  return NextResponse.json({ count: leads.length, leads });
}
