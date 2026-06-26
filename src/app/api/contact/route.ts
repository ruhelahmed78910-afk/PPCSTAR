import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY ?? "re_ZwUu5R3x_BjWgorDttiHoLHrriB78jCwG");

export async function POST(request: Request) {
  try {
    const { name, email, company, adspend, message } = await request.json();

    if (!name || !email || !company || !adspend) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: "PPC STAR Contact Form <onboarding@resend.dev>",
      to: "info@ppcstar.co.uk",
      replyTo: email,
      subject: `New Strategy Call Request — ${name} (${company})`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #F8FAFC; padding: 32px; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); padding: 24px 32px; border-radius: 10px; margin-bottom: 24px;">
            <h1 style="color: white; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px;">
              PPC <span style="color: #3B82F6;">STAR</span>
            </h1>
            <p style="color: #94A3B8; margin: 6px 0 0; font-size: 13px;">New Strategy Call Request</p>
          </div>

          <div style="background: white; border-radius: 10px; padding: 28px 32px; border: 1px solid #E2E8F0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; width: 140px;">
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em;">Name</span>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
                  <span style="font-size: 15px; color: #0F172A; font-weight: 600;">${name}</span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em;">Email</span>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
                  <a href="mailto:${email}" style="font-size: 15px; color: #2563EB; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em;">Company</span>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
                  <span style="font-size: 15px; color: #0F172A;">${company}</span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: ${message ? "1px solid #F1F5F9" : "none"};">
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em;">Monthly Ad Spend</span>
                </td>
                <td style="padding: 10px 0; border-bottom: ${message ? "1px solid #F1F5F9" : "none"};">
                  <span style="display: inline-block; background: #EFF6FF; color: #2563EB; font-size: 13px; font-weight: 700; padding: 4px 12px; border-radius: 20px;">${adspend}</span>
                </td>
              </tr>
              ${message ? `
              <tr>
                <td style="padding: 10px 0; vertical-align: top;">
                  <span style="font-size: 12px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em;">Message</span>
                </td>
                <td style="padding: 10px 0;">
                  <span style="font-size: 15px; color: #334155; line-height: 1.6;">${message}</span>
                </td>
              </tr>` : ""}
            </table>
          </div>

          <div style="margin-top: 20px; text-align: center;">
            <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #2563EB, #3B82F6); color: white; font-size: 14px; font-weight: 600; padding: 12px 28px; border-radius: 8px; text-decoration: none;">
              Reply to ${name}
            </a>
          </div>

          <p style="text-align: center; font-size: 12px; color: #94A3B8; margin-top: 24px;">
            Submitted via ppcstar.co.uk contact form
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
