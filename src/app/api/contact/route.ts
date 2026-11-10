import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long").max(100),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters long").max(150),
  message: z.string().min(10, "Message must be at least 10 characters long").max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: "Validation failed. Please check the provided information.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = result.data;

    // In production, send via Resend, SendGrid, or forward to webhook if API key configured
    // For logging and safe execution:
    console.log(`[Contact Message Received] From: ${name} <${email}> | Subject: ${subject}`);

    // If an external webhook or email service environment variable is provided, dispatch it
    if (process.env.CONTACT_WEBHOOK_URL) {
      try {
        await fetch(process.env.CONTACT_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject, message, timestamp: new Date().toISOString() }),
        });
      } catch (err) {
        console.error("Webhook notification error:", err);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Your message has been received, and Umair will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while processing your request. Please try again or email directly.",
      },
      { status: 500 }
    );
  }
}

