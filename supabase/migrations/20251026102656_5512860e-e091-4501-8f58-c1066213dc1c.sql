-- Fix security warning: Set search_path for increment_work_views function
CREATE OR REPLACE FUNCTION public.increment_work_views(work_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.works
  SET views = views + 1
  WHERE id = work_id;
END;
$$;