-- Expand activity type coverage for admin audit/security events.
ALTER TABLE public.user_activity_logs
DROP CONSTRAINT IF EXISTS user_activity_logs_activity_type_check;

ALTER TABLE public.user_activity_logs
ADD CONSTRAINT user_activity_logs_activity_type_check
CHECK (
  activity_type IN (
    'registration',
    'login',
    'logout',
    'admin_login',
    'admin_logout',
    'admin_payment_approve',
    'admin_payment_reject',
    'security_alert'
  )
);
