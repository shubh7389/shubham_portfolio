import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  budget?: string;
  message: string;
}

export const submitContactForm = createServerFn({ method: "POST" })
  .handler(async ({ data }: { data: ContactFormData }) => {
    const { name, email, subject, budget, message } = data;

    if (!name || !email || !message) {
      throw new Error("Name, email, and message are required.");
    }

    // 1. Insert into Supabase using standard client (compatible with RLS insert policies).
    const { data: insertedData, error: dbError } = await supabase
      .from("contact_messages")
      .insert({
        name,
        email,
        subject: subject || null,
        budget: budget || null,
        message,
      })
      .select();

    if (dbError) {
      console.error("Database insert error:", dbError);
      throw new Error("Failed to save contact message to database.");
    }

    // 2. Send email via Resend REST API (highly compatible with Cloudflare Workers Edge runtime)
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TARGET_EMAIL = process.env.CONTACT_EMAIL;

    if (!RESEND_API_KEY) {
      console.warn("RESEND_API_KEY is not defined. Contact message was saved to Supabase, but email notification could not be sent.");
      return {
        success: true,
        emailSent: false,
        message: "Message saved to database, but email delivery is not configured.",
      };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: TARGET_EMAIL,
          reply_to: email,
          subject: `New Portfolio Message from ${name}: ${subject || "No Subject"}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 12px; background-color: #ffffff;">
              <h2 style="color: #7c3aed; margin-top: 0; border-bottom: 2px solid #f4f4f5; padding-bottom: 10px;">New Contact Form Submission</h2>
              <div style="margin-top: 15px; margin-bottom: 15px;">
                <p style="margin: 5px 0;"><strong>Sender Name:</strong> ${name}</p>
                <p style="margin: 5px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #7c3aed; text-decoration: none;">${email}</a></p>
                <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject || "N/A"}</p>
                <p style="margin: 5px 0;"><strong>Project Budget:</strong> ${budget || "N/A"}</p>
              </div>
              <div style="background-color: #f4f4f5; padding: 15px; border-radius: 8px; margin-top: 20px;">
                <h4 style="margin-top: 0; margin-bottom: 8px; color: #3f3f46;">Message Content:</h4>
                <p style="white-space: pre-wrap; margin: 0; color: #18181b; line-height: 1.6;">${message}</p>
              </div>
              <footer style="margin-top: 30px; font-size: 12px; color: #a1a1aa; text-align: center; border-t: 1px solid #f4f4f5; padding-top: 15px;">
                Sent automatically from your portfolio website.
              </footer>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error("Resend API error response:", errorData);
        return {
          success: true,
          emailSent: false,
          error: "Resend API returned non-200 status code.",
        };
      }

      return {
        success: true,
        emailSent: true,
      };
    } catch (emailError) {
      console.error("Failed to send email via Resend:", emailError);
      return {
        success: true,
        emailSent: false,
        error: emailError instanceof Error ? emailError.message : String(emailError),
      };
    }
  });
