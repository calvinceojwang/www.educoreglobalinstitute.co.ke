
-- Fix 1: Remove user self-access to activity logs (admin-only access)
DROP POLICY IF EXISTS "Users can view their own activity logs" ON public.user_activity_logs;

-- Fix 2: Replace the INSERT policy to require user_id = auth.uid() (no NULLs)
DROP POLICY IF EXISTS "Authenticated users can log own activity" ON public.user_activity_logs;

CREATE POLICY "Authenticated users can log own activity"
ON public.user_activity_logs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
