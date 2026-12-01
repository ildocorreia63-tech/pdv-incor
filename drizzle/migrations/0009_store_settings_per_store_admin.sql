INSERT INTO public.store_settings (store_id, store_name)
SELECT s.id, s.name FROM public.stores s
WHERE NOT EXISTS (SELECT 1 FROM public.store_settings x WHERE x.store_id = s.id);
CREATE UNIQUE INDEX IF NOT EXISTS store_settings_store_id_key ON public.store_settings(store_id);
CREATE POLICY "Store admins manage own settings" ON public.store_settings FOR ALL TO authenticated
USING (public.is_store_admin(store_id)) WITH CHECK (public.is_store_admin(store_id));