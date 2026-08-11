"use server";

import { resend } from "@/lib/resend";
import { events } from "@/config/events";

interface SendReceiptParams {
  leadName: string;
  leadEmail: string;
  leadPhone: string;
  eventId: string;
  isTeam: boolean;
  teamName?: string;
  teammates?: { name: string; email: string; phone: string }[];
  pitchDeckUrl?: string;
}

export async function sendConfirmationEmail(params: SendReceiptParams) {
  if (!resend) {
    console.warn("Resend client not configured. Skipping confirmation email.");
    return { success: false, error: "Email client not configured" };
  }

  const event = events.find((e) => e.id === params.eventId);
  if (!event) {
    return { success: false, error: "Event not found" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const senderEmail = "onboarding@resend.dev"; // In production, replace with verified sender e.g. "registrations@ecelltiu.in"

  const teammatesHtml =
    params.isTeam && params.teammates && params.teammates.length > 0
      ? `
      <div style="margin-top: 15px; padding: 12px; border: 1px solid rgba(108, 92, 231, 0.2); border-radius: 8px; background: rgba(11, 11, 20, 0.5);">
        <h4 style="margin: 0 0 10px 0; color: #00F5D4; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Teammates</h4>
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; color: #F7F7FC;">
          <thead>
            <tr style="border-bottom: 1px solid rgba(247, 247, 252, 0.1); padding-bottom: 5px;">
              <th style="padding: 5px;">Name</th>
              <th style="padding: 5px;">Email</th>
              <th style="padding: 5px;">Phone</th>
            </tr>
          </thead>
          <tbody>
            ${params.teammates
              .map(
                (tm) => `
              <tr style="border-bottom: 1px solid rgba(247, 247, 252, 0.05);">
                <td style="padding: 6px 5px;">${tm.name}</td>
                <td style="padding: 6px 5px;">${tm.email}</td>
                <td style="padding: 6px 5px;">${tm.phone}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `
      : "";

  const pitchDeckHtml = params.pitchDeckUrl
    ? `
      <p style="margin: 10px 0; font-size: 14px;">
        <strong>Pitch Deck:</strong> 
        <a href="${params.pitchDeckUrl}" style="color: #00F5D4; text-decoration: none;" target="_blank">View Uploaded Deck ↗</a>
      </p>
    `
    : "";

  const coordinatorContactsHtml = event.coordinators
    .map(
      (c) => `
      <div style="font-size: 13px; margin-bottom: 6px;">
        <strong>${c.name}</strong> (${c.role})<br/>
        Phone: <a href="tel:${c.phone}" style="color: #6C5CE7; text-decoration: none;">${c.phone}</a> | 
        Email: <a href="mailto:${c.email}" style="color: #6C5CE7; text-decoration: none;">${c.email}</a>
      </div>
    `
    )
    .join("");

  const emailHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Registration Confirmed: ${event.title}</title>
      </head>
      <body style="font-family: 'Inter', sans-serif; background-color: #0B0B14; color: #F7F7FC; padding: 30px; margin: 0; line-height: 1.6;">
        <div style="max-width: 600px; margin: 0 auto; background: #131322; border-radius: 16px; border: 1px solid rgba(108, 92, 231, 0.15); overflow: hidden;">
          
          <!-- Banner Header -->
          <div style="background: linear-gradient(135deg, #0B0B14 0%, #6C5CE7 100%); padding: 35px 25px; text-align: center; border-bottom: 1px solid rgba(108, 92, 231, 0.2);">
            <div style="font-size: 12px; font-weight: bold; letter-spacing: 3px; color: #00F5D4; text-transform: uppercase; margin-bottom: 8px;">E-Cell TIU Synapse</div>
            <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">REGISTRATION CONFIRMED</h1>
          </div>
          
          <!-- Content body -->
          <div style="padding: 30px 25px;">
            <p style="margin-top: 0; font-size: 16px; color: #F7F7FC;">Hey <strong>${params.leadName}</strong>,</p>
            <p style="font-size: 14px; color: #A0A0B0;">You're officially registered! We've received your submission for <strong>${event.title}</strong>. Below are your registration and schedule details.</p>
            
            <!-- Summary box -->
            <div style="margin: 25px 0; padding: 20px; background: rgba(108, 92, 231, 0.05); border-left: 4px solid #6C5CE7; border-radius: 4px 12px 12px 4px;">
              <h3 style="margin: 0 0 10px 0; font-size: 16px; color: #ffffff; text-transform: uppercase; letter-spacing: 0.5px;">Event details</h3>
              <p style="margin: 5px 0; font-size: 14px;"><strong>Date:</strong> ${event.date}</p>
              <p style="margin: 5px 0; font-size: 14px;"><strong>Time:</strong> ${event.time}</p>
              <p style="margin: 5px 0; font-size: 14px;"><strong>Venue:</strong> ${event.venue}</p>
              <p style="margin: 5px 0; font-size: 14px;"><strong>Pass Fee:</strong> ${event.registrationFee} (Status: Paid/Verified)</p>
            </div>

            <!-- Registration details -->
            <div style="margin-bottom: 25px;">
              <h3 style="margin: 0 0 10px 0; font-size: 16px; color: #ffffff; text-transform: uppercase; letter-spacing: 0.5px;">Submission Summary</h3>
              <p style="margin: 5px 0; font-size: 14px;"><strong>Lead Contact:</strong> ${params.leadPhone} (${params.leadEmail})</p>
              ${params.isTeam ? `<p style="margin: 5px 0; font-size: 14px;"><strong>Team Name:</strong> ${params.teamName}</p>` : ""}
              ${pitchDeckHtml}
              ${teammatesHtml}
            </div>

            <hr style="border: 0; border-top: 1px solid rgba(247, 247, 252, 0.1); margin: 30px 0;"/>

            <!-- Next steps & contacts -->
            <div style="margin-bottom: 10px;">
              <h3 style="margin: 0 0 10px 0; font-size: 15px; color: #ffffff; text-transform: uppercase; letter-spacing: 0.5px;">Need Help or Have Questions?</h3>
              <p style="font-size: 13px; color: #A0A0B0; margin-top: 0;">Feel free to contact the event student coordinators directly:</p>
              ${coordinatorContactsHtml}
            </div>
            
            <div style="margin-top: 30px; text-align: center;">
              <a href="${siteUrl}/events/${event.id}" style="display: inline-block; background-color: #00F5D4; color: #0B0B14; font-weight: 700; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; padding: 12px 25px; border-radius: 30px; text-decoration: none;" target="_blank">
                Visit Event Hub
              </a>
            </div>

          </div>

          <!-- Footer -->
          <div style="background: #08080E; padding: 20px; text-align: center; font-size: 11px; color: #6E6E7A; border-top: 1px solid rgba(108, 92, 231, 0.05);">
            <p style="margin: 0 0 5px 0;">This is an automated receipt for your event registration with E-Cell TIU.</p>
            <p style="margin: 0;">© 2026 E-Cell TIU. Techno India University, Salt Lake, Sector V, Kolkata.</p>
          </div>

        </div>
      </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: `E-Cell TIU <${senderEmail}>`,
      to: [params.leadEmail],
      subject: `Registration Confirmed: ${event.title} - E-Cell TIU`,
      html: emailHtml,
    });

    return { success: true, id: data.data?.id };
  } catch (error: any) {
    console.error("Failed to send Resend email:", error);
    return { success: false, error: error.message };
  }
}
