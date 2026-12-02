-- Store isolation test (read-only: always ends with RAISE EXCEPTION, so everything rolls back).
-- Seeds one customer, expense and sale per store, impersonates each store owner and
-- checks they see their own rows and zero rows from other stores.
-- Expected message: RESULTADO(OK): ...   Any FALHA means a cross-store leak.
DO $$
DECLARE m record; t text; v_leak int; v_own int; v_report text := ''; v_fail boolean := false;
BEGIN
  INSERT INTO public.customers (store_id, name) SELECT store_id, 'TESTE isolamento' FROM public.store_members WHERE role='owner';
  INSERT INTO public.expenses (store_id, description, amount, created_by) SELECT store_id, 'TESTE isolamento', 1, user_id FROM public.store_members WHERE role='owner';
  INSERT INTO public.sales (store_id, operator_id, subtotal, total) SELECT store_id, user_id, 1, 1 FROM public.store_members WHERE role='owner';
  FOR m IN SELECT store_id, user_id FROM public.store_members WHERE role='owner' LOOP
    PERFORM set_config('request.jwt.claims', json_build_object('sub', m.user_id, 'role','authenticated')::text, true);
    PERFORM set_config('request.headers', '{}', true);
    SET LOCAL ROLE authenticated;
    FOREACH t IN ARRAY ARRAY['customers','expenses','sales','store_operators'] LOOP
      EXECUTE format('SELECT count(*) FILTER (WHERE store_id <> $1), count(*) FILTER (WHERE store_id = $1) FROM public.%I', t) INTO v_leak, v_own USING m.store_id;
      IF v_leak > 0 OR (t <> 'store_operators' AND v_own = 0) THEN v_fail := true; END IF;
      v_report := v_report || format('%s: própria=%s outras=%s; ', t, v_own, v_leak);
    END LOOP;
    RESET ROLE;
    v_report := v_report || ' | ';
  END LOOP;
  RAISE EXCEPTION 'RESULTADO(%): %', CASE WHEN v_fail THEN 'FALHA' ELSE 'OK' END, v_report;
END $$;
