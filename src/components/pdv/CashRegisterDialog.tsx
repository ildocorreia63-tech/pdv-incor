import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { formatBRL } from "@/lib/format";
import { DollarSign, ArrowDownCircle, ArrowUpCircle, Lock, LockOpen, Printer, Loader2, X } from "lucide-react";

type Session = {
  id: string;
  opened_by: string;
  opened_at: string;
  opening_amount: number;
  opening_notes: string | null;
  closed_by: string | null;
  closed_at: string | null;
  closing_amount: number | null;
  expected_amount: number | null;
  difference: number | null;
  closing_notes: string | null;
  status: "open" | "closed";
};

type Movement = {
  id: string;
  cash_register_id: string;
  type: "sangria" | "reforco";
  amount: number;
  reason: string | null;
  created_at: string;
};

type SaleRow = { total: number; payment_method: string | null; created_at: string };
type PaymentRow = { amount: number; method: string; sale_id: string | null; status: string; paid_at: string | null };

async function fetchOpenSession(operatorId: string, storeId: string): Promise<Session | null> {
  const { data, error } = await supabase
    .from("cash_registers")
    .select("*")
    .eq("status", "open")
    .eq("opened_by", operatorId)
    .eq("store_id", storeId)
    .maybeSingle();
  if (error) throw error;
  return data as Session | null;
}

async function fetchMovements(sessionId: string): Promise<Movement[]> {
  const { data, error } = await supabase
    .from("cash_movements")
    .select("*")
    .eq("cash_register_id", sessionId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((m) => ({ ...m, type: m.type as Movement["type"], amount: Number(m.amount) }));
}

async function fetchSalesSince(iso: string, operatorId: string, storeId: string, untilIso?: string): Promise<SaleRow[]> {
  let query = supabase.from("sales").select("id,created_at").eq("store_id", storeId).eq("operator_id", operatorId).neq("status", "cancelled").gte("created_at", iso);
  if (untilIso) query = query.lte("created_at", untilIso);
  const { data: sales, error: salesError } = await query;
  if (salesError) throw salesError;
  const ids = (sales ?? []).map((sale) => sale.id);
  if (ids.length === 0) return [];
  const { data: payments, error: paymentError } = await supabase
    .from("payments")
    .select("amount,method,sale_id,status,paid_at")
    .in("sale_id", ids)
    .eq("store_id", storeId)
    .eq("status", "paid");
  if (paymentError) throw paymentError;
  const saleTimes = new Map((sales ?? []).map((sale) => [sale.id, sale.created_at]));
  return ((payments ?? []) as PaymentRow[])
    .flatMap((payment) => {
      const createdAt = payment.sale_id ? saleTimes.get(payment.sale_id) : undefined;
      if (!createdAt) return [];
      return [{
      total: Number(payment.amount),
      payment_method: payment.method,
      created_at: createdAt,
    }]; });
}

function paymentBreakdown(sales: SaleRow[]) {
  const map: Record<string, number> = {};
  for (const s of sales) {
    const k = s.payment_method || "outros";
    map[k] = (map[k] ?? 0) + s.total;
  }
  return map;
}

/**
 * Prints via a hidden iframe instead of window.open: popups opened after an
 * await (save to database) are blocked by browsers, especially on mobile.
 */
function printReport(html: string) {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) { iframe.remove(); toast.error("Não foi possível imprimir"); return; }
  doc.open();
  doc.write(`<!doctype html><html><head><meta charset="utf-8"><title>Caixa</title>
    <style>
      body{font-family:ui-monospace,Menlo,monospace;font-size:12px;padding:10px;color:#000}
      h1{font-size:14px;margin:4px 0;text-align:center}
      h2{font-size:12px;margin:8px 0 4px}
      hr{border:none;border-top:1px dashed #000;margin:6px 0}
      table{width:100%;border-collapse:collapse}
      td{padding:1px 0}
      .r{text-align:right}
      .b{font-weight:700}
      @media print{@page{margin:5mm}}
    </style></head><body>${html}</body></html>`);
  doc.close();
  const win = iframe.contentWindow;
  setTimeout(() => {
    try { win.focus(); win.print(); } catch { toast.error("Não foi possível imprimir"); }
    setTimeout(() => iframe.remove(), 60_000);
  }, 250);
}

const paymentLabel: Record<string, string> = {
  cash: "Dinheiro", pix: "PIX", card_delivery: "Cartão (entrega)",
  credit: "Crédito", debit: "Débito", fiado: "Fiado",
  meal_voucher: "Vale-refeição", credit_note: "Nota de crédito", outros: "Outros",
};

export function CashRegisterDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { user, store } = useAuth();
  const [loadError, setLoadError] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [sales, setSales] = useState<SaleRow[]>([]);
  const [loading, setLoading] = useState(false);

  // Open form
  const [openAmount, setOpenAmount] = useState<number>(0);
  const [openNotes, setOpenNotes] = useState("");

  // Movement form
  const [movType, setMovType] = useState<"sangria" | "reforco">("sangria");
  const [movAmount, setMovAmount] = useState<number>(0);
  const [movReason, setMovReason] = useState("");

  // Close form
  const [closingAmount, setClosingAmount] = useState<number>(0);
  const [closingNotes, setClosingNotes] = useState("");
  const [closing, setClosing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
    if (!user?.id || !store?.id) { setSession(null); return; }
    const s = await fetchOpenSession(user.id, store.id);
    setSession(s);
    if (s) {
      const [mv, sl] = await Promise.all([fetchMovements(s.id), fetchSalesSince(s.opened_at, s.opened_by, store.id, s.closed_at ?? undefined)]);
      setMovements(mv);
      setSales(sl);
    } else {
      setMovements([]);
      setSales([]);
    }
    } catch {
      setLoadError("Não foi possível conferir o caixa. Nenhuma abertura ou fechamento será permitido até recarregar.");
    } finally { setLoading(false); }
  }, [user?.id, store?.id]);

  useEffect(() => { if (open) void load(); }, [open, load]);

  const totals = useMemo(() => {
    const cashSales = sales.filter((s) => (s.payment_method || "").toLowerCase() === "cash")
      .reduce((s, x) => s + x.total, 0);
    const reforco = movements.filter((m) => m.type === "reforco").reduce((s, m) => s + m.amount, 0);
    const sangria = movements.filter((m) => m.type === "sangria").reduce((s, m) => s + m.amount, 0);
    const opening = Number(session?.opening_amount ?? 0);
    const expected = opening + cashSales + reforco - sangria;
    const salesTotal = sales.reduce((s, x) => s + x.total, 0);
    return { opening, cashSales, reforco, sangria, expected, salesTotal, byPayment: paymentBreakdown(sales) };
  }, [session, movements, sales]);

  const openRegister = async () => {
    if (loadError || !store?.id || !Number.isFinite(openAmount) || openAmount < 0) return toast.error("Confira o caixa e o valor inicial.");
    const { data: userRes } = await supabase.auth.getUser();
    if (!userRes.user) return toast.error("Faça login");
    const { error } = await supabase.from("cash_registers").insert({
      store_id: store.id,
      opened_by: userRes.user.id,
      opening_amount: openAmount,
      opening_notes: openNotes || null,
    });
    if (error) return toast.error("Erro ao abrir: " + error.message);
    toast.success("Caixa aberto");
    setOpenAmount(0); setOpenNotes("");
    printReport(openingHtml(openAmount, openNotes, userRes.user.email ?? ""));
    await load();
  };

  const addMovement = async () => {
    if (!session || loadError || !store?.id) return;
    if (!movAmount || movAmount <= 0) return toast.error("Valor inválido");
    const { data: userRes } = await supabase.auth.getUser();
    if (!userRes.user) return toast.error("Faça login");
    const { error } = await supabase.from("cash_movements").insert({
      store_id: store.id,
      cash_register_id: session.id,
      type: movType,
      amount: movAmount,
      reason: movReason || null,
      created_by: userRes.user.id,
    });
    if (error) return toast.error("Erro: " + error.message);
    toast.success(`${movType === "sangria" ? "Sangria" : "Reforço"} de ${formatBRL(movAmount)} registrada`);
    setMovAmount(0); setMovReason("");
    await load();
  };

  const closeRegister = async () => {
    if (!session || loadError || !store?.id || !Number.isFinite(closingAmount) || closingAmount < 0) return;
    setClosing(true);
    const diff = closingAmount - totals.expected;
    const { data: userRes } = await supabase.auth.getUser();
    if (!userRes.user || userRes.user.id !== session.opened_by) { setClosing(false); return toast.error("Entre como o operador deste caixa."); }
    const { data: closed, error } = await supabase.from("cash_registers").update({
      status: "closed",
      closed_at: new Date().toISOString(),
      closed_by: userRes.user.id,
      closing_amount: closingAmount,
      expected_amount: totals.expected,
      difference: diff,
      closing_notes: closingNotes || null,
    }).eq("id", session.id).eq("store_id", store.id).eq("opened_by", userRes.user.id).eq("status", "open").select("id").maybeSingle();
    setClosing(false);
    if (error) return toast.error("Erro ao fechar: " + error.message);
    if (!closed) return toast.error("O caixa não foi fechado. Recarregue e confira seu acesso.");
    toast.success("Caixa fechado");
    printReport(closingHtml(session, totals, closingAmount, diff, closingNotes, movements, user?.user_metadata?.display_name || user?.email || session.opened_by));
    setClosingAmount(0); setClosingNotes("");
    await load();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Caixa de {user?.user_metadata?.display_name || user?.email || "operador"}
            {session ? (
              <Badge className="bg-emerald-500 text-white">Aberto</Badge>
            ) : (
              <Badge variant="outline">Fechado</Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            {session
              ? `Aberto em ${new Date(session.opened_at).toLocaleString("pt-BR")}`
              : "Nenhum caixa aberto no momento."}
          </DialogDescription>
        </DialogHeader>

        {loadError ? <div role="alert" className="space-y-3 text-sm text-destructive"><p>{loadError}</p><Button variant="outline" onClick={() => void load()}>Tentar novamente</Button></div> : loading ? (
          <div className="flex justify-center py-8"><Loader2 className="h-5 w-5 animate-spin" /></div>
        ) : !session ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Informe o valor inicial (fundo de caixa) para começar. Um comprovante de abertura será impresso.
            </p>
            <div>
              <Label>Fundo de caixa (R$)</Label>
              <Input type="number" step="0.01" min={0} value={openAmount || ""} onChange={(e) => setOpenAmount(Number(e.target.value) || 0)} />
            </div>
            <div>
              <Label>Observações</Label>
              <Textarea rows={2} value={openNotes} onChange={(e) => setOpenNotes(e.target.value)} placeholder="Ex.: troco em moedas" />
            </div>
            <Button className="w-full" onClick={openRegister}>
              <LockOpen className="h-4 w-4 mr-1" /> Abrir caixa
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Summary */}
            <Card className="p-3 space-y-1 text-sm">
              <Row label="Fundo de abertura" value={totals.opening} />
              <Row label="Vendas em dinheiro" value={totals.cashSales} />
              <Row label="Reforços (+)" value={totals.reforco} className="text-emerald-700" />
              <Row label="Sangrias (−)" value={-totals.sangria} className="text-destructive" />
              <div className="border-t border-border pt-1 mt-1">
                <Row label="Esperado em caixa" value={totals.expected} bold />
              </div>
              <div className="text-[11px] text-muted-foreground pt-1">
                Total geral de vendas no período: {formatBRL(totals.salesTotal)}
              </div>
            </Card>

            {/* Movements */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Nova movimentação</p>
              <div className="flex gap-1">
                <Button size="sm" variant={movType === "sangria" ? "default" : "outline"} className="flex-1" onClick={() => setMovType("sangria")}>
                  <ArrowDownCircle className="h-4 w-4 mr-1" /> Sangria
                </Button>
                <Button size="sm" variant={movType === "reforco" ? "default" : "outline"} className="flex-1" onClick={() => setMovType("reforco")}>
                  <ArrowUpCircle className="h-4 w-4 mr-1" /> Reforço
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">Valor (R$)</Label>
                  <Input type="number" step="0.01" min={0} value={movAmount || ""} onChange={(e) => setMovAmount(Number(e.target.value) || 0)} />
                </div>
                <div>
                  <Label className="text-xs">Motivo</Label>
                  <Input value={movReason} onChange={(e) => setMovReason(e.target.value)} placeholder="Opcional" />
                </div>
              </div>
              <Button size="sm" className="w-full" onClick={addMovement}>Registrar</Button>

              {movements.length > 0 && (
                <div className="border-t border-border pt-2 space-y-1 max-h-32 overflow-y-auto">
                  {movements.map((m) => (
                    <div key={m.id} className="flex justify-between text-xs">
                      <span className={m.type === "sangria" ? "text-destructive" : "text-emerald-700"}>
                        {m.type === "sangria" ? "− Sangria" : "+ Reforço"} {m.reason ? `· ${m.reason}` : ""}
                      </span>
                      <span className="tabular-nums">{formatBRL(m.amount)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Close */}
            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-sm font-medium">Fechamento de caixa</p>
              {Object.keys(totals.byPayment).length > 0 && (
                <Card className="p-3 space-y-1 text-xs">
                  <p className="text-sm font-medium mb-1">Vendas por forma de pagamento</p>
                  {Object.entries(totals.byPayment)
                    .sort((a, b) => b[1] - a[1])
                    .map(([method, value]) => (
                      <Row key={method} label={paymentLabel[method] || method} value={value} />
                    ))}
                  <div className="border-t border-border pt-1 mt-1">
                    <Row label="Total vendas" value={totals.salesTotal} bold />
                  </div>
                </Card>
              )}
              <div>
                <Label className="text-xs">Valor contado em dinheiro (R$)</Label>
                <Input type="number" step="0.01" min={0} value={closingAmount || ""} onChange={(e) => setClosingAmount(Number(e.target.value) || 0)} />
                {closingAmount > 0 && (
                  <p className={`mt-1 text-xs ${closingAmount - totals.expected === 0 ? "text-emerald-700" : closingAmount - totals.expected > 0 ? "text-amber-700" : "text-destructive"}`}>
                    Diferença: {formatBRL(closingAmount - totals.expected)}
                  </p>
                )}
              </div>
              <div>
                <Label className="text-xs">Observações</Label>
                <Textarea rows={2} value={closingNotes} onChange={(e) => setClosingNotes(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => printReport(closingHtml(session, totals, closingAmount || totals.expected, (closingAmount || totals.expected) - totals.expected, closingNotes, movements, user?.user_metadata?.display_name || user?.email || session.opened_by))}>
                  <Printer className="h-4 w-4 mr-1" /> Imprimir prévia
                </Button>
                <Button variant="destructive" className="flex-1" onClick={closeRegister} disabled={closing}>
                  {closing ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Lock className="h-4 w-4 mr-1" />}
                  Fechar caixa
                </Button>
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4 mr-1" /> Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value, bold, className }: { label: string; value: number; bold?: boolean; className?: string }) {
  return (
    <div className={`flex justify-between ${bold ? "font-bold text-base" : ""} ${className ?? ""}`}>
      <span>{label}</span>
      <span className="tabular-nums">{formatBRL(value)}</span>
    </div>
  );
}

function openingHtml(amount: number, notes: string, email: string) {
  return `
    <h1>ABERTURA DE CAIXA</h1>
    <hr/>
    <div>Data: ${new Date().toLocaleString("pt-BR")}</div>
    <div>Operador: ${email || "-"}</div>
    <hr/>
    <table>
      <tr><td>Fundo de caixa</td><td class="r b">${formatBRL(amount)}</td></tr>
    </table>
    ${notes ? `<hr/><div><b>Obs:</b> ${notes}</div>` : ""}
    <hr/>
    <div style="text-align:center">— Caixa aberto —</div>
  `;
}

type Totals = { opening: number; cashSales: number; reforco: number; sangria: number; expected: number; salesTotal: number; byPayment: Record<string, number> };
function closingHtml(session: Session, t: Totals, counted: number, diff: number, notes: string, movs: Movement[], operatorName: string) {
  const pay = Object.entries(t.byPayment)
    .map(([k, v]) => `<tr><td>${paymentLabel[k] || k}</td><td class="r">${formatBRL(v)}</td></tr>`).join("");
  const movRows = movs.map((m) => `<tr><td>${m.type === "sangria" ? "− Sangria" : "+ Reforço"}${m.reason ? " · " + m.reason : ""}</td><td class="r">${formatBRL(m.amount)}</td></tr>`).join("");
  return `
    <h1>FECHAMENTO DE CAIXA</h1>
    <hr/>
    <div>Operador: ${operatorName}</div>
    <div>Abertura: ${new Date(session.opened_at).toLocaleString("pt-BR")}</div>
    <div>Fechamento: ${new Date().toLocaleString("pt-BR")}</div>
    <hr/>
    <h2>Resumo (dinheiro)</h2>
    <table>
      <tr><td>Fundo de abertura</td><td class="r">${formatBRL(t.opening)}</td></tr>
      <tr><td>Vendas em dinheiro</td><td class="r">${formatBRL(t.cashSales)}</td></tr>
      <tr><td>Reforços</td><td class="r">${formatBRL(t.reforco)}</td></tr>
      <tr><td>Sangrias</td><td class="r">− ${formatBRL(t.sangria)}</td></tr>
      <tr><td class="b">Esperado</td><td class="r b">${formatBRL(t.expected)}</td></tr>
      <tr><td class="b">Contado</td><td class="r b">${formatBRL(counted)}</td></tr>
      <tr><td class="b">Diferença</td><td class="r b">${formatBRL(diff)}</td></tr>
    </table>
    <hr/>
    <h2>Vendas por forma</h2>
    <table>${pay || '<tr><td colspan="2">Sem vendas</td></tr>'}
      <tr><td class="b">Total vendas</td><td class="r b">${formatBRL(t.salesTotal)}</td></tr>
    </table>
    ${movRows ? `<hr/><h2>Movimentações</h2><table>${movRows}</table>` : ""}
    ${notes ? `<hr/><div><b>Obs:</b> ${notes}</div>` : ""}
    <hr/>
    <div style="text-align:center">— Caixa fechado —</div>
  `;
}
