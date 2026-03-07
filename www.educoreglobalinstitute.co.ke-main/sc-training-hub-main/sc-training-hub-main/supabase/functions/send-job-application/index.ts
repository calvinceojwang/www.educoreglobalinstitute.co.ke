import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation schema
const JobApplicationSchema = z.object({
  fullName: z.string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name too long')
    .regex(/^[a-zA-Z\s-']+$/, 'Full name contains invalid characters'),
  email: z.string()
    .email('Invalid email address')
    .max(255, 'Email too long'),
  phone: z.string()
    .min(9, 'Phone number too short')
    .max(20, 'Phone number too long')
    .regex(/^[\d\s+()-]+$/, 'Phone contains invalid characters'),
  coverLetter: z.string()
    .min(50, 'Cover letter must be at least 50 characters')
    .max(5000, 'Cover letter too long (max 5000 characters)'),
  linkedIn: z.string()
    .url('Invalid LinkedIn URL')
    .optional()
    .or(z.literal('')),
  experience: z.string()
    .min(1, 'Experience is required')
    .max(50, 'Experience field too long'),
  jobTitle: z.string()
    .min(2, 'Job title is required')
    .max(100, 'Job title too long'),
  department: z.string()
    .min(2, 'Department is required')
    .max(100, 'Department too long'),
  location: z.string()
    .min(2, 'Location is required')
    .max(100, 'Location too long'),
});

// Mask sensitive data for logging
function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@');
  if (!domain) return '***@***';
  const maskedLocal = localPart.length > 2 
    ? localPart.substring(0, 2) + '***' 
    : '***';
  return `${maskedLocal}@${domain}`;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Received job application request");

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authentication check
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Authentication required' }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      throw new Error("Server configuration error");
    }

    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid or expired authentication' }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("User authenticated for job application");

    // Parse and validate input
    const rawData = await req.json();
    const validation = JobApplicationSchema.safeParse(rawData);
    
    if (!validation.success) {
      console.error("Validation failed:", validation.error.errors[0].message);
      return new Response(
        JSON.stringify({ error: validation.error.errors[0].message }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const application = validation.data;
    console.log("Application validated for:", maskEmail(application.email));

    // Send confirmation email to applicant using fetch
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "EduCore Global Institute Careers <onboarding@resend.dev>",
        to: [application.email],
        subject: `Application Received: ${application.jobTitle}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f8fafc;">
            <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
              <div style="background: linear-gradient(135deg, #1e40af 0%, #7c3aed 100%); padding: 40px; border-radius: 16px 16px 0 0; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 28px;">Application Received!</h1>
              </div>
              
              <div style="background: white; padding: 40px; border-radius: 0 0 16px 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                <p style="font-size: 16px; color: #334155; line-height: 1.6;">Dear ${application.fullName},</p>
                
                <p style="font-size: 16px; color: #334155; line-height: 1.6;">
                  Thank you for applying for the <strong>${application.jobTitle}</strong> position at EduCore Global Institute.
                </p>
                
                <div style="background: #f1f5f9; padding: 20px; border-radius: 8px; margin: 24px 0;">
                  <h3 style="margin: 0 0 12px 0; color: #1e293b;">Application Details:</h3>
                  <p style="margin: 8px 0; color: #475569;"><strong>Position:</strong> ${application.jobTitle}</p>
                  <p style="margin: 8px 0; color: #475569;"><strong>Department:</strong> ${application.department}</p>
                  <p style="margin: 8px 0; color: #475569;"><strong>Location:</strong> ${application.location}</p>
                </div>
                
                <p style="font-size: 16px; color: #334155; line-height: 1.6;">
                  We have received your application and our HR team will review it carefully. If your qualifications match our requirements, we will contact you to schedule an interview.
                </p>
                
                <p style="font-size: 16px; color: #334155; line-height: 1.6;">
                  In the meantime, feel free to explore our training programs at <a href="https://educoreglobal.co.ke" style="color: #7c3aed;">educoreglobal.co.ke</a>.
                </p>
                
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 32px 0;">
                
                <p style="font-size: 14px; color: #64748b; text-align: center;">
                  Best regards,<br>
                  <strong>EduCore Global Institute</strong><br>
                  Nairobi, Kenya | +254 703 916 894
                </p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    if (!emailRes.ok) {
      console.error("Resend API error");
      throw new Error("Failed to send confirmation email");
    }

    console.log("Applicant confirmation email sent successfully");

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Application submitted successfully" 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "An error occurred";
    console.error("Error processing job application");
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
