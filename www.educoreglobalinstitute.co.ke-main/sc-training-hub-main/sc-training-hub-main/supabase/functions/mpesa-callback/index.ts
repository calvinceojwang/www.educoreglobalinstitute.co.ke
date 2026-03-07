import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { Resend } from "https://esm.sh/resend@2.0.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

// SECURITY: Known Safaricom IP ranges for M-Pesa callbacks
// These are documented Safaricom production IP addresses
// Source: Safaricom Developer Portal documentation
const SAFARICOM_IP_RANGES = [
  '196.201.214.',   // Safaricom Production Range 1
  '196.201.213.',   // Safaricom Production Range 2
  '196.201.212.',   // Safaricom Production Range 3
  '41.223.36.',     // Safaricom Range
  '41.215.96.',     // Safaricom Range
  '41.215.97.',     // Safaricom Range
  '41.76.252.',     // Safaricom Range
  '41.76.253.',     // Safaricom Range
];

// For development/sandbox, allow these IPs (should be restricted in production)
const ALLOWED_DEV_IPS = ['127.0.0.1', '::1', 'localhost'];

// SECURITY: Validate callback source IP
function isValidSafaricomIP(ip: string | null): boolean {
  if (!ip) return false;
  
  // Clean the IP (handle IPv4-mapped IPv6 addresses like ::ffff:192.168.1.1)
  const cleanIP = ip.replace('::ffff:', '');
  
  // Check against Safaricom IP ranges
  const isSafaricomIP = SAFARICOM_IP_RANGES.some(range => cleanIP.startsWith(range));
  
  // In development/sandbox, also allow local IPs
  const isDevelopment = Deno.env.get('ENVIRONMENT') !== 'production';
  const isLocalIP = isDevelopment && ALLOWED_DEV_IPS.some(devIP => cleanIP.includes(devIP));
  
  return isSafaricomIP || isLocalIP;
}

// Extract client IP from request headers
function getClientIP(req: Request): string | null {
  // Check common proxy headers (in order of reliability)
  const xForwardedFor = req.headers.get('x-forwarded-for');
  if (xForwardedFor) {
    // x-forwarded-for may contain multiple IPs: client, proxy1, proxy2
    // The first IP is typically the original client
    return xForwardedFor.split(',')[0].trim();
  }
  
  const xRealIP = req.headers.get('x-real-ip');
  if (xRealIP) return xRealIP.trim();
  
  const cfConnectingIP = req.headers.get('cf-connecting-ip');
  if (cfConnectingIP) return cfConnectingIP.trim();
  
  return null;
}

// Mask sensitive data for logging
function maskPhone(phone: string | number | undefined): string {
  if (!phone) return '***';
  const phoneStr = String(phone);
  if (phoneStr.length < 6) return '***';
  return `***${phoneStr.slice(-4)}`;
}

function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@');
  if (!domain) return '***@***';
  const maskedLocal = localPart.length > 2 
    ? localPart.substring(0, 2) + '***' 
    : '***';
  return `${maskedLocal}@${domain}`;
}

function maskTransactionId(id: string | undefined): string {
  if (!id) return '***';
  return `***${id.slice(-4)}`;
}

async function sendPaymentConfirmationEmail(email: string, courseTitle: string, amount: number, transactionId: string, trainingDate: string, trainingTime: string, trainingType: string) {
  try {
    const emailResponse = await resend.emails.send({
      from: "EduCore Global Institute <onboarding@resend.dev>",
      to: [email],
      subject: `Payment Confirmed - ${courseTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); padding: 40px 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700;">Payment Confirmed! ✅</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Your M-Pesa payment was successful</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 40px 30px;">
              <p style="font-size: 16px; color: #333; margin: 0 0 25px 0;">Dear Participant,</p>
              
              <p style="font-size: 16px; color: #333; margin: 0 0 25px 0;">Great news! Your M-Pesa payment has been successfully processed. Here are your booking details:</p>
              
              <!-- Payment Details Card -->
              <div style="background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); border-radius: 12px; padding: 25px; margin: 25px 0; border-left: 4px solid #f97316;">
                <h3 style="color: #ea580c; margin: 0 0 20px 0; font-size: 18px;">📋 Booking Details</h3>
                
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Course:</td>
                    <td style="padding: 8px 0; color: #333; font-weight: 600; font-size: 14px;">${courseTitle}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Amount Paid:</td>
                    <td style="padding: 8px 0; color: #16a34a; font-weight: 700; font-size: 16px;">KES ${amount.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Transaction ID:</td>
                    <td style="padding: 8px 0; color: #333; font-weight: 600; font-size: 14px;">${transactionId}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Training Type:</td>
                    <td style="padding: 8px 0; color: #333; font-weight: 600; font-size: 14px;">${trainingType}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Training Date:</td>
                    <td style="padding: 8px 0; color: #333; font-weight: 600; font-size: 14px;">${trainingDate}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Training Time:</td>
                    <td style="padding: 8px 0; color: #333; font-weight: 600; font-size: 14px;">${trainingTime}</td>
                  </tr>
                </table>
              </div>
              
              <p style="font-size: 16px; color: #333; margin: 25px 0;">Please save this email for your records. We look forward to seeing you at the training!</p>
              
              <p style="font-size: 16px; color: #333; margin: 25px 0 10px 0;">Best regards,</p>
              <p style="font-size: 16px; color: #f97316; font-weight: 600; margin: 0;">EduCore Global Institute Team</p>
            </div>
            
            <!-- Footer -->
            <div style="background-color: #f9fafb; padding: 25px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="font-size: 12px; color: #9ca3af; margin: 0;">Need help? Contact us at +254 703 916 894</p>
              <p style="font-size: 12px; color: #9ca3af; margin: 10px 0 0 0;">© 2024 EduCore Global Institute. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });
    console.log("Payment confirmation email sent successfully");
    return emailResponse;
  } catch (error) {
    console.error("Error sending payment confirmation email");
    throw error;
  }
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // SECURITY: Validate callback source IP
    const clientIP = getClientIP(req);
    console.log("M-Pesa callback received from IP:", clientIP ? `${clientIP.substring(0, 8)}***` : 'unknown');
    
    if (!isValidSafaricomIP(clientIP)) {
      console.error("SECURITY: Callback rejected - invalid source IP");
      // Return success to prevent information disclosure about IP validation
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const callback = await req.json();
    console.log("M-Pesa callback validated - processing");

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Extract callback data
    const body = callback.Body?.stkCallback;
    
    if (!body) {
      console.error("Invalid callback structure");
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const checkoutRequestId = body.CheckoutRequestID;
    const resultCode = body.ResultCode;

    // Validate checkoutRequestId format (basic validation)
    if (!checkoutRequestId || typeof checkoutRequestId !== 'string' || checkoutRequestId.length < 10) {
      console.error("Invalid CheckoutRequestID format");
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Log sanitized callback details
    console.log("Callback details:", { 
      checkoutRequestIdMasked: maskTransactionId(checkoutRequestId),
      resultCode,
      success: resultCode === 0
    });

    // SECURITY: Verify the transaction exists in our database before processing
    const { data: existingPayment, error: fetchError } = await supabase
      .from('payments')
      .select('id, amount, payment_status')
      .eq('transaction_id', checkoutRequestId)
      .single();

    if (fetchError || !existingPayment) {
      console.error("No payment found for CheckoutRequestID");
      // Return success to prevent retries but don't update anything
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // SECURITY: Check if already processed (idempotency)
    if (existingPayment.payment_status === 'completed') {
      console.log("Payment already completed, skipping");
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Already processed" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (existingPayment.payment_status === 'failed') {
      console.log("Payment already marked as failed, skipping");
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Already processed" }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (resultCode === 0) {
      // Payment successful - extract callback metadata
      type CallbackMetadataItem = { Name?: string; Value?: string | number };
      const metadata = (body.CallbackMetadata?.Item || []) as CallbackMetadataItem[];
      
      const getMetadataValue = (name: string) => {
        const item = metadata.find((m) => m.Name === name);
        return item?.Value;
      };

      const amount = getMetadataValue('Amount');
      const mpesaReceiptNumber = getMetadataValue('MpesaReceiptNumber');
      const phoneNumber = getMetadataValue('PhoneNumber');

      // Log sanitized payment data
      console.log("Payment successful:", { 
        receiptMasked: maskTransactionId(mpesaReceiptNumber),
        phoneMasked: maskPhone(phoneNumber)
      });

      // SECURITY: Verify amount matches (within tolerance for rounding)
      if (amount && existingPayment.amount) {
        const amountDiff = Math.abs(Number(existingPayment.amount) - Number(amount));
        if (amountDiff > 1) {
          console.error("Amount mismatch detected - flagging for review");
          // Flag for manual review - don't auto-complete
          const { error: flagError } = await supabase
            .from('payments')
            .update({
              payment_status: 'pending_review',
              updated_at: new Date().toISOString(),
            })
            .eq('id', existingPayment.id)
            .eq('payment_status', 'pending');
          
          if (flagError) {
            console.error("Error flagging payment for review");
          }
          return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
      }

      // SECURITY: Only update if still pending (idempotency protection)
      const { error: updateError } = await supabase
        .from('payments')
        .update({
          payment_status: 'completed',
          transaction_id: mpesaReceiptNumber,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingPayment.id)
        .eq('payment_status', 'pending');

      if (updateError) {
        console.error("Error updating payment record");
      } else {
        // Reconcile webinar registrations that were started with the same checkout request ID
        const { error: webinarUpdateError } = await supabase
          .from('webinar_registrations')
          .update({
            payment_status: 'completed',
            transaction_id: mpesaReceiptNumber || checkoutRequestId,
            updated_at: new Date().toISOString(),
          })
          .eq('transaction_id', checkoutRequestId)
          .eq('payment_status', 'pending');

        if (webinarUpdateError) {
          console.error("Error updating webinar registration record");
        }

        console.log("Payment record updated successfully");
        
        // Fetch full payment details for email
        const { data: paymentDetails, error: detailsError } = await supabase
          .from('payments')
          .select('email, course_title, amount, training_date, training_time, training_type')
          .eq('id', existingPayment.id)
          .single();

        if (!detailsError && paymentDetails) {
          try {
            await sendPaymentConfirmationEmail(
              paymentDetails.email,
              paymentDetails.course_title,
              paymentDetails.amount,
              mpesaReceiptNumber || checkoutRequestId,
              paymentDetails.training_date || 'To be confirmed',
              paymentDetails.training_time || 'To be confirmed',
              paymentDetails.training_type || 'Standard Training'
            );
            console.log("Payment confirmation email sent to:", maskEmail(paymentDetails.email));
          } catch (emailError) {
            console.error("Failed to send payment confirmation email");
            // Don't fail the callback response, just log the error
          }
        }
      }
    } else {
      // Payment failed or cancelled
      console.log("Payment failed or cancelled with result code:", resultCode);

      // SECURITY: Only update if still pending
      const { error: updateError } = await supabase
        .from('payments')
        .update({
          payment_status: 'failed',
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingPayment.id)
        .eq('payment_status', 'pending');

      if (updateError) {
        console.error("Error updating payment record");
      }

      const { error: webinarUpdateError } = await supabase
        .from('webinar_registrations')
        .update({
          payment_status: 'failed',
          updated_at: new Date().toISOString(),
        })
        .eq('transaction_id', checkoutRequestId)
        .eq('payment_status', 'pending');

      if (webinarUpdateError) {
        console.error("Error updating webinar registration record");
      }
    }

    // Always respond with success to Safaricom
    return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in mpesa-callback function');
    // Still return success to Safaricom
    return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
