-- Add policies to explicitly deny anonymous access to sensitive tables

-- For profiles table: Deny anonymous access
CREATE POLICY "Deny anonymous access to profiles" 
ON public.profiles 
FOR SELECT 
TO anon
USING (false);

-- For payments table: Deny anonymous access  
CREATE POLICY "Deny anonymous access to payments"
ON public.payments
FOR SELECT
TO anon
USING (false);

-- For user_roles table: Deny anonymous access
CREATE POLICY "Deny anonymous access to user_roles"
ON public.user_roles
FOR SELECT
TO anon
USING (false);

-- Also add deny policies for INSERT/UPDATE/DELETE operations for anonymous users

CREATE POLICY "Deny anonymous insert to profiles"
ON public.profiles
FOR INSERT
TO anon
WITH CHECK (false);

CREATE POLICY "Deny anonymous update to profiles"
ON public.profiles
FOR UPDATE
TO anon
USING (false);

CREATE POLICY "Deny anonymous delete to profiles"
ON public.profiles
FOR DELETE
TO anon
USING (false);

CREATE POLICY "Deny anonymous insert to payments"
ON public.payments
FOR INSERT
TO anon
WITH CHECK (false);

CREATE POLICY "Deny anonymous update to payments"
ON public.payments
FOR UPDATE
TO anon
USING (false);

CREATE POLICY "Deny anonymous delete to payments"
ON public.payments
FOR DELETE
TO anon
USING (false);

CREATE POLICY "Deny anonymous insert to user_roles"
ON public.user_roles
FOR INSERT
TO anon
WITH CHECK (false);

CREATE POLICY "Deny anonymous update to user_roles"
ON public.user_roles
FOR UPDATE
TO anon
USING (false);

CREATE POLICY "Deny anonymous delete to user_roles"
ON public.user_roles
FOR DELETE
TO anon
USING (false);