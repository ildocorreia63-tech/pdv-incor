import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Busca o logo configurado em store_settings da loja ativa.
 * Retorna null quando não há logo personalizado (usa-se o logo padrão do app).
 * Cache por loja para evitar refetch a cada navegação.
 */
const cache = new Map<string, string | null>();

export const useStoreLogo = () => {
  const { store } = useAuth();
  const storeId = store?.id;
  const [logo, setLogo] = useState<string | null>(storeId ? cache.get(storeId) ?? null : null);

  useEffect(() => {
    if (!storeId) return;
    let alive = true;
    (async () => {
      try {
        const { data } = await supabase.from("store_settings").select("logo_url").eq("store_id", storeId).maybeSingle();
        const url = (data as { logo_url?: string | null } | null)?.logo_url ?? null;
        cache.set(storeId, url);
        if (alive) setLogo(url);
      } catch {
        if (alive) setLogo(null);
      }
    })();
    return () => { alive = false; };
  }, [storeId]);

  return logo;
};
