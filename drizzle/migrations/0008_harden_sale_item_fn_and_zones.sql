ALTER FUNCTION public.validate_sale_item_price() SET search_path = '';
DROP POLICY IF EXISTS "Delivery zones public read" ON public.delivery_zones;
CREATE POLICY "Delivery zones public read" ON public.delivery_zones
  FOR SELECT TO anon, authenticated
  USING (active = true AND store_id = public.current_store_id());