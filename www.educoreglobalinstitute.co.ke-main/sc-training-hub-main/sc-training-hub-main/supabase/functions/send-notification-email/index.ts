import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  type:
    | "booking_confirmation"
    | "webinar_registration"
    | "admin_booking_alert"
    | "invoice_to_company"
    | "invoice_to_individual"
    | "cheque_booking"
    | "card_payment_success";
  to: string;
  data: Record<string, unknown>;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authentication check - require valid user session
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      console.log("Request rejected: Missing authorization header");
      return new Response(
        JSON.stringify({ error: "Authentication required" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Validate SUPABASE configuration
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      console.error("Supabase configuration missing");
      return new Response(
        JSON.stringify({ error: "Server configuration error" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Create authenticated Supabase client
    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    // Verify user authentication
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      console.log("Request rejected: Invalid authentication token");
      return new Response(
        JSON.stringify({ error: "Invalid authentication" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { type, to, data }: EmailRequest = await req.json();

    const ADMIN_EMAIL = "info@educoreglobalinstitute.co.ke";
    const { data: isAdmin } = await supabaseClient.rpc("has_role", {
      _user_id: user.id,
      _role: "admin",
    });
    const selfOnlyTypes = ["booking_confirmation", "webinar_registration", "invoice_to_individual", "cheque_booking", "card_payment_success"];
    const adminOnlyTypes = ["admin_booking_alert"];

    if (adminOnlyTypes.includes(type) && to !== ADMIN_EMAIL) {
      return new Response(
        JSON.stringify({ error: "Admin alerts can only be sent to the configured admin inbox" }),
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (selfOnlyTypes.includes(type) && to !== user.email && !isAdmin) {
      console.log(`Request rejected: Email mismatch. User: ${user.email?.substring(0, 3)}***, Requested: ${to.substring(0, 3)}***`);
      return new Response(
        JSON.stringify({ error: "Can only send this notification to your own email address" }),
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Validate email type
    if (!["booking_confirmation", "webinar_registration", "admin_booking_alert", "invoice_to_company", "invoice_to_individual", "cheque_booking", "card_payment_success"].includes(type)) {
      return new Response(
        JSON.stringify({ error: "Invalid email type" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    let subject = "";
    let html = "";

    if (type === "booking_confirmation") {
      subject = `Booking Confirmed: ${data.courseName} - EduCore Global Institute`;
      html = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0066cc, #0099ff); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; width: 150px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
            .highlight { background: #e6f3ff; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .logo { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">🎓 EduCore Global Institute</div>
              <h1>Booking Confirmed!</h1>
            </div>
            <div class="content">
              <p>Dear Learner,</p>
              <p>Your training course has been successfully booked with EduCore Global Institute. Here are your booking details:</p>
              
              <div class="highlight">
                <div class="detail-row">
                  <span class="detail-label">Course:</span>
                  <span><strong>${data.courseName}</strong></span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Training Date:</span>
                  <span>${data.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span>${data.time}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Duration:</span>
                  <span>5 Days</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Training Type:</span>
                  <span>${data.trainingType}</span>
                </div>
                ${data.bookingType ? `
                <div class="detail-row">
                  <span class="detail-label">Booking Type:</span>
                  <span>${data.bookingType}</span>
                </div>
                ` : ''}
                ${data.participantCount && data.participantCount > 1 ? `
                <div class="detail-row">
                  <span class="detail-label">Participants:</span>
                  <span>${data.participantCount} people</span>
                </div>
                ` : ''}
                <div class="detail-row">
                  <span class="detail-label">Amount Paid:</span>
                  <span><strong>${data.currency} ${data.amount?.toLocaleString()}</strong></span>
                </div>
              </div>
              
              <h3>What to Expect:</h3>
              <ul>
                <li>📚 Comprehensive training materials will be provided</li>
                <li>👨‍🏫 Expert instructors with industry experience</li>
                <li>🎖️ Certificate of Completion upon finishing the course</li>
                <li>💻 ${data.trainingType?.includes('Virtual') ? 'Zoom link will be shared before the session' : 'Training venue details will be communicated'}</li>
              </ul>
              
              <p>We look forward to seeing you in the training session!</p>
              <p>If you have any questions, please contact us:</p>
               <p>📧 info@educoreglobalinstitute.co.ke | 📞 +254 703 916 894</p>
               
               <p>Best regards,<br><strong>EduCore Global Institute Team</strong></p>
            </div>
            <div class="footer">
              <p>EduCore Global Institute</p>
              <p>Kenya • Uganda • Tanzania • Rwanda • Zambia • Djibouti • Nigeria • Ghana • Dubai</p>
              <p>This is an automated email. Please do not reply directly to this message.</p>
            </div>
          </div>
        </body>
        </html>
      `;
    } else if (type === "webinar_registration") {
      subject = `Registration Confirmed: ${data.webinarName}`;
      html = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0066cc, #0099ff); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; width: 150px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
            .highlight { background: #e6f3ff; padding: 15px; border-radius: 8px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📺 Webinar Registration Confirmed!</h1>
            </div>
            <div class="content">
              <p>Dear Participant,</p>
              <p>You have successfully registered for our webinar. Here are the details:</p>
              
              <div class="highlight">
                <div class="detail-row">
                  <span class="detail-label">Webinar:</span>
                  <span>${data.webinarName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span>${data.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span>${data.time}</span>
                </div>
                ${data.amount && data.amount > 0 ? `
                <div class="detail-row">
                  <span class="detail-label">Amount Paid:</span>
                  <span><strong>KES ${data.amount?.toLocaleString()}</strong></span>
                </div>
                ` : `
                <div class="detail-row">
                  <span class="detail-label">Type:</span>
                  <span>Free Webinar</span>
                </div>
                `}
              </div>
              
              <p>You will receive a reminder email with the joining link before the webinar starts.</p>
              <p>If you have any questions, please don't hesitate to contact our support team.</p>
              
              <p>Best regards,<br>The Webinars Team</p>
            </div>
            <div class="footer">
              <p>This is an automated email. Please do not reply directly to this message.</p>
            </div>
          </div>
        </body>
        </html>
      `;
    } else if (type === "admin_booking_alert") {
      subject = String(data.subject || "New Booking Alert - EduCore");
      html = `
        <h2>New Booking Alert</h2>
        <p>${String(data.message || "A new booking/payment request was submitted.")}</p>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `;
    } else if (type === "invoice_to_company") {
      subject = String(data.subject || "Company Invoice Request - EduCore");
      html = `
        <h2>EduCore Company Invoice</h2>
        <p>Dear ${String(data.companyName || "Team")},</p>
        <p>An invoice request has been initiated for training with EduCore Global Institute.</p>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `;
    } else if (type === "invoice_to_individual") {
      subject = String(data.subject || "Invoice Sent - EduCore");
      html = `
        <h2>EduCore Personal Invoice</h2>
        <p>Your invoice has been generated successfully.</p>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `;
    } else if (type === "cheque_booking") {
      subject = String(data.subject || "New Cheque Payment Booking - EduCore");
      html = `
        <h2>Cheque Payment Booking Received</h2>
        <p>Your cheque booking request has been received and is pending verification.</p>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `;
    } else if (type === "card_payment_success") {
      subject = String(data.subject || "Card Payment Confirmed - EduCore");
      html = `
        <h2>Card Payment Successful</h2>
        <p>Your payment was completed successfully. Thank you for booking with EduCore.</p>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `;
    }

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Training Platform <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
      }),
    });

    const emailResult = await emailResponse.json();

    console.log("Email sent successfully to authenticated user");

    return new Response(JSON.stringify(emailResult), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (_error: unknown) {
    console.error("Error in send-notification-email function");
    return new Response(
      JSON.stringify({ error: "Failed to send notification" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
