import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const DARAJA_CONSUMER_KEY = Deno.env.get('DARAJA_CONSUMER_KEY');
const DARAJA_CONSUMER_SECRET = Deno.env.get('DARAJA_CONSUMER_SECRET');
const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY');
const DARAJA_BASE_URL = Deno.env.get('DARAJA_BASE_URL') || "https://sandbox.safaricom.co.ke";
const DARAJA_SHORTCODE = Deno.env.get('DARAJA_SHORTCODE') || "174379";
const DARAJA_PASSKEY = Deno.env.get('DARAJA_PASSKEY') || "bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919";
const MPESA_SETTLEMENT_MSISDN = Deno.env.get('MPESA_SETTLEMENT_MSISDN') || "+254703916894";
const MPESA_ACCOUNT_REFERENCE = Deno.env.get('MPESA_ACCOUNT_REFERENCE') || MPESA_SETTLEMENT_MSISDN;

// Input validation schema
const STKPushSchema = z.object({
  phone: z.string()
    .min(9, 'Phone number too short')
    .max(15, 'Phone number too long')
    .regex(/^(\+?254|0)?[17]\d{8}$/, 'Invalid Kenyan phone number format'),
  amount: z.number()
    .positive('Amount must be positive')
    .min(1, 'Minimum amount is KES 1')
    .max(300000, 'Amount exceeds M-Pesa transaction limit of KES 300,000'),
  accountReference: z.string()
    .max(12, 'Account reference too long')
    .regex(/^[a-zA-Z0-9\s-]+$/, 'Account reference contains invalid characters')
    .optional(),
  transactionDesc: z.string()
    .max(13, 'Description too long')
    .regex(/^[a-zA-Z0-9\s]*$/, 'Description contains invalid characters')
    .optional(),
  callbackUrl: z.string().url().optional(),
});

const QuerySchema = z.object({
  action: z.literal('query'),
  checkoutRequestId: z.string().min(10, 'Invalid checkout request ID'),
});

// Sanitize text for M-Pesa API (remove special characters)
function sanitizeForMpesa(str: string, maxLength: number): string {
  return str
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .trim()
    .substring(0, maxLength);
}

// Mask sensitive data for logging
function maskPhone(phone: string): string {
  if (phone.length < 6) return '***';
  return `***${phone.slice(-4)}`;
}

function maskUserId(userId: string): string {
  return userId.substring(0, 8) + '***';
}

async function getAccessToken(): Promise<string> {
  console.log("Requesting Daraja access token...");
  
  if (!DARAJA_CONSUMER_KEY || !DARAJA_CONSUMER_SECRET) {
    console.error("Daraja credentials not configured");
    throw new Error("Daraja API credentials are not configured.");
  }
  
  const auth = btoa(`${DARAJA_CONSUMER_KEY}:${DARAJA_CONSUMER_SECRET}`);
  
  const response = await fetch(`${DARAJA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
    method: 'GET',
    headers: {
      'Authorization': `Basic ${auth}`,
    },
  });

  if (!response.ok) {
    console.error("Token request failed with status:", response.status);
    throw new Error(`Failed to get access token: ${response.status}`);
  }

  const data = await response.json();
  
  if (!data.access_token) {
    throw new Error("Invalid token response from Safaricom API");
  }
  
  console.log("Access token obtained successfully");
  return data.access_token;
}

function formatPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/[\s+-]/g, '');
  
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1);
  } else if (cleaned.startsWith('7') || cleaned.startsWith('1')) {
    cleaned = '254' + cleaned;
  } else if (!cleaned.startsWith('254')) {
    cleaned = '254' + cleaned;
  }
  
  return cleaned;
}

function generateTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

function generatePassword(shortcode: string, passkey: string, timestamp: string): string {
  const dataStr = `${shortcode}${passkey}${timestamp}`;
  return btoa(dataStr);
}

async function handleSTKPush(body: z.infer<typeof STKPushSchema>, userId: string, accessToken: string): Promise<Response> {
  const { phone, amount, transactionDesc, callbackUrl } = body;

  // Log sanitized data only
  console.log("Processing STK Push request", { 
    userId: maskUserId(userId),
    phoneLastDigits: maskPhone(phone),
    amountRange: amount > 50000 ? 'high' : amount > 10000 ? 'medium' : 'low',
    accountReference: sanitizeForMpesa(MPESA_ACCOUNT_REFERENCE, 12)
  });

  const formattedPhone = formatPhoneNumber(phone);
  const timestamp = generateTimestamp();
  const password = generatePassword(DARAJA_SHORTCODE, DARAJA_PASSKEY, timestamp);
  const defaultCallbackUrl = `${SUPABASE_URL}/functions/v1/mpesa-callback`;

  // All M-Pesa payments use a single configured destination/account reference.
  const sanitizedReference = sanitizeForMpesa(MPESA_ACCOUNT_REFERENCE, 12) || '254703916894';
  const sanitizedDesc = sanitizeForMpesa(transactionDesc || 'Course Payment', 13);

  const stkPushPayload = {
    BusinessShortCode: DARAJA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: Math.round(amount),
    PartyA: formattedPhone,
    PartyB: DARAJA_SHORTCODE,
    PhoneNumber: formattedPhone,
    CallBackURL: callbackUrl || defaultCallbackUrl,
    AccountReference: sanitizedReference,
    TransactionDesc: sanitizedDesc,
  };

  const stkResponse = await fetch(`${DARAJA_BASE_URL}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(stkPushPayload),
  });

  const stkResult = await stkResponse.json();
  
  // Log only non-sensitive response data
  console.log("STK Push response", { 
    success: stkResult.ResponseCode === "0",
    hasCheckoutId: !!stkResult.CheckoutRequestID
  });

  if (stkResult.ResponseCode === "0") {
    return new Response(JSON.stringify({
      success: true,
      message: "STK Push sent successfully",
      checkoutRequestId: stkResult.CheckoutRequestID,
      merchantRequestId: stkResult.MerchantRequestID,
      responseDescription: stkResult.ResponseDescription,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } else {
    console.error("STK Push failed:", stkResult.ResponseCode);
    return new Response(JSON.stringify({
      success: false,
      message: stkResult.errorMessage || stkResult.ResponseDescription || "STK Push failed",
      errorCode: stkResult.errorCode || stkResult.ResponseCode,
    }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
}

async function handleQuery(checkoutRequestId: string, accessToken: string): Promise<Response> {
  console.log("Querying transaction status");

  const timestamp = generateTimestamp();
  const password = generatePassword(DARAJA_SHORTCODE, DARAJA_PASSKEY, timestamp);

  const queryPayload = {
    BusinessShortCode: DARAJA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    CheckoutRequestID: checkoutRequestId,
  };

  const queryResponse = await fetch(`${DARAJA_BASE_URL}/mpesa/stkpushquery/v1/query`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(queryPayload),
  });

  const queryResult = await queryResponse.json();
  
  // Log only non-sensitive data
  console.log("Query response", { 
    success: queryResult.ResponseCode === "0",
    resultCode: queryResult.ResultCode
  });

  if (queryResult.ResponseCode === "0") {
    return new Response(JSON.stringify({
      success: true,
      resultCode: queryResult.ResultCode,
      resultDesc: queryResult.ResultDesc,
      merchantRequestId: queryResult.MerchantRequestID,
      checkoutRequestId: queryResult.CheckoutRequestID,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } else {
    return new Response(JSON.stringify({
      success: false,
      message: queryResult.errorMessage || queryResult.ResponseDescription || "Query failed",
      errorCode: queryResult.errorCode || queryResult.ResponseCode,
    }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Authentication required' 
      }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      throw new Error("Server configuration error");
    }

    const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Invalid or expired authentication' 
      }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log("User authenticated:", maskUserId(user.id));

    if (!DARAJA_CONSUMER_KEY || !DARAJA_CONSUMER_SECRET) {
      throw new Error("Missing Daraja API credentials");
    }

    const body = await req.json();
    
    // Determine action and validate accordingly
    if (body.action === 'query' && body.checkoutRequestId) {
      const queryValidation = QuerySchema.safeParse(body);
      if (!queryValidation.success) {
        return new Response(JSON.stringify({
          success: false,
          message: queryValidation.error.errors[0].message
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      const accessToken = await getAccessToken();
      return await handleQuery(queryValidation.data.checkoutRequestId, accessToken);
    } else {
      // Validate STK Push request
      const stkValidation = STKPushSchema.safeParse(body);
      if (!stkValidation.success) {
        console.error("Validation failed:", stkValidation.error.errors[0].message);
        return new Response(JSON.stringify({
          success: false,
          message: stkValidation.error.errors[0].message
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      const accessToken = await getAccessToken();
      return await handleSTKPush(stkValidation.data, user.id, accessToken);
    }

  } catch (error: unknown) {
    console.error('Error in mpesa-stk-push function');
    const errorMessage = error instanceof Error ? error.message : "An error occurred";
    return new Response(JSON.stringify({
      success: false,
      message: errorMessage,
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
