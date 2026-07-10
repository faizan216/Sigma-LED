import { NextResponse } from "next/server";

// In production, wire this to an email service (Resend/Nodemailer) or store in DB.
export async function POST(req) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }
    // TODO: integrate email sending service (e.g. Resend) here
    console.log("Contact form submission:", { name, email, message });
    return NextResponse.json({ message: "Message received. We'll get back to you soon!" });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}