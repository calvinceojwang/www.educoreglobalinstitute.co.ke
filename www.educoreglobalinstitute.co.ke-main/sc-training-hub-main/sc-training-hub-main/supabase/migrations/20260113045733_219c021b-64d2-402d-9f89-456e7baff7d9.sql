-- Add 'pending_review' to the payment_status check constraint
-- First drop the existing constraint if it exists
ALTER TABLE public.payments DROP CONSTRAINT IF EXISTS payments_payment_status_check;

-- Add the updated constraint with 'pending_review' status
ALTER TABLE public.payments ADD CONSTRAINT payments_payment_status_check 
  CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded', 'pending_review'));