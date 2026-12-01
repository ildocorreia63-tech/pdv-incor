import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface AiDescriptionHelperProps {
  storeId: string | undefined;
  productName: string;
  onGenerated: (description: string) => void;
}

/** Gera uma sugestão de descrição; o texto vai para o campo Descrição para revisão, sem salvar. */
export function AiDescriptionHelper({ storeId, productName, onGenerated }: AiDescriptionHelperProps) {
  const [ingredients, setIngredients] = useState("");
  const [highlights, setHighlights] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!storeId) return toast.error("Loja não carregada. Recarregue a página.");
    if (!productName.trim()) return toast.error("Preencha o nome do produto primeiro.");
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke<{ description?: string; error?: string }>(
        "generate-product-description",
        { body: { storeId, name: productName.trim(), ingredients, highlights } },
      );
      if (error) {
        let msg = "Não foi possível gerar a descrição.";
        try { const b = await (error as { context?: Response }).context?.json(); if (b?.error) msg = b.error; } catch { /* mantém mensagem padrão */ }
        throw new Error(msg);
      }
      if (!data?.description) throw new Error(data?.error ?? "Resposta vazia.");
      onGenerated(data.description);
      toast.success("Descrição gerada. Confira antes de salvar.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erro ao gerar descrição.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2 rounded-md border border-border bg-muted/40 p-3">
      <div className="flex items-center gap-2 text-sm font-medium"><Sparkles className="h-4 w-4 text-primary" aria-hidden /> Gerar descrição com IA</div>
      <div><Label htmlFor="ai-ingredients">Ingredientes</Label>
        <Textarea id="ai-ingredients" rows={2} maxLength={800} placeholder="Pão brioche, blend 180g, cheddar, bacon…" value={ingredients} onChange={(e) => setIngredients(e.target.value)} /></div>
      <div><Label htmlFor="ai-highlights">Diferenciais</Label>
        <Textarea id="ai-highlights" rows={2} maxLength={800} placeholder="Carne artesanal, molho da casa…" value={highlights} onChange={(e) => setHighlights(e.target.value)} /></div>
      <Button type="button" variant="secondary" size="sm" className="w-full" onClick={generate} disabled={loading}>
        {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Gerando…</> : <><Sparkles className="h-4 w-4" /> Gerar descrição</>}
      </Button>
    </div>
  );
}
