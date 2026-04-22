import React from "react";
import { BarChart, Bar, LineChart, Line, Tooltip, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, RefreshCw, FileText, Layers, CheckCircle2, Hourglass, ChevronUp, ChevronDown } from "lucide-react";
import useGetDadosNFE from "../portalnotas/hooks/useGetDadosNFE";
import { useNotasStore } from "../portalnotas/store/useNotasStore";
import { NFE } from "../portalnotas/transform/schema";
import { WCMAPI } from "@/api/apiConfig";

// --- Theme Primary helper ---
const PRIMARY = "hsl(var(--primary))";

// -------- Utils --------
const parseBRLNumber = (v: unknown): number => {
  if (typeof v === "number") return v;
  if (v == null) return 0;
  let s = String(v).trim();
  if (!s) return 0;
  s = s.replace(/[\sR$]/g, "").replace(/[^\d.,-]/g, "");
  const hasComma = s.includes(",");
  const hasDot = s.includes(".");
  if (hasComma && hasDot) s = s.replace(/\./g, "").replace(",", ".");
  else if (hasComma) s = s.replace(",", ".");
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
};

const fmtBRL = (n: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  }).format(n || 0);

const toDateKey = (s: string): string => {
  if (!s) return "";
  const iso = new Date(s);
  if (!isNaN(iso.getTime())) return iso.toISOString().slice(0, 10);
  const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (m) {
    const [_, d, mo, y] = m;
    return `${y}-${mo}-${d}`; // yyyy-MM-dd
  }
  return s;
};

const toDateInput = (d: Date) => d.toISOString().slice(0, 10);

// -------- Dashboard Component --------
export default function NfeDashboard() {
  const { getnfedata } = useGetDadosNFE();
  const itens = useNotasStore((s) => s.items) as unknown as NFE[];
  const filtro = useNotasStore((s) => s.filtro);

  // estado local para inputs de período
  const [ini, setIni] = React.useState<string>(filtro?.datainicial || "");
  const [fim, setFim] = React.useState<string>(filtro?.datafinal || "");

  // 1) Carregamento inicial: se não houver período no store, usa últimos 7 dias.
  // 2) Sempre faz 1 chamada inicial com o período atual (do store ou default).
  const didInitRef = React.useRef(false);
  React.useEffect(() => {
    if (didInitRef.current) return;
    didInitRef.current = true;

    let start = filtro?.datainicial;
    let end = filtro?.datafinal;

    if (!start || !end) {
      const today = new Date();
      const last7 = new Date();
      last7.setDate(today.getDate() - 7);
      start = toDateInput(last7);
      end = toDateInput(today);
      useNotasStore.setState((s: any) => ({
        filtro: { ...s.filtro, datainicial: start, datafinal: end },
      }));
      setIni(start);
      setFim(end);
    } else {
      setIni(start);
      setFim(end);
    }

    // dispara busca inicial
    getnfedata();
  }, [getnfedata, filtro?.datainicial, filtro?.datafinal]);

  // Mantém inputs sincronizados se filtro mudar externamente
  React.useEffect(() => {
    if (filtro?.datainicial) setIni(filtro.datainicial);
    if (filtro?.datafinal) setFim(filtro.datafinal);
  }, [filtro?.datainicial, filtro?.datafinal]);

  // Aplicar período (atualiza store e busca)
  const aplicarPeriodo = () => {
    if (!ini || !fim) return;
    useNotasStore.setState((s: any) => ({
      filtro: { ...s.filtro, datainicial: ini, datafinal: fim },
    }));
    getnfedata();
  };

  // ---- Derivados ----
  const totalNotas = itens?.length || 0;
  const totalValor = itens.reduce((acc, n) => acc + parseBRLNumber(n.VALOR), 0);

  // processadas = IDMOV preenchido (diferente de "", "-1", "0")
  const isProcessed = (id?: string) => !!id && id.trim() !== "" && id !== "-1" && id !== "0";

  const processadas = (itens || []).filter((n) => isProcessed(n.IDMOV));
  const qtdProcessadas = processadas.length;
  const valorProcessadas = processadas.reduce((acc, n) => acc + parseBRLNumber(n.VALOR), 0);

  const pendentes = (itens || []).filter((n) => !isProcessed(n.IDMOV));
  const qtdPendentes = pendentes.length;
  const valorPendentes = pendentes.reduce((acc, n) => acc + parseBRLNumber(n.VALOR), 0);

  // Valor por CFOP
  const byCFOPMap = new Map<string, number>();
  for (const n of itens) {
    const key = n.CFOP || "(sem CFOP)";
    byCFOPMap.set(key, (byCFOPMap.get(key) || 0) + parseBRLNumber(n.VALOR));
  }
  const byCFOP = Array.from(byCFOPMap, ([name, value]) => ({ name, value }));

  // Top 5 emitentes por valor
  const byEmitenteMap = new Map<string, number>();
  for (const n of itens) {
    const key = n.NOME_EMITENTE || n.CNPJ_EMITENTE || "(desconhecido)";
    byEmitenteMap.set(key, (byEmitenteMap.get(key) || 0) + parseBRLNumber(n.VALOR));
  }
  const topEmitentes = Array.from(byEmitenteMap, ([name, value]) => ({
    name,
    value,
  }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Notas por dia (contagem e valor total)
  const byDayMap = new Map<string, { count: number; value: number }>();
  for (const n of itens) {
    const day = toDateKey(n.DATAEMISSAO) || "(sem data)";
    const cur = byDayMap.get(day) || { count: 0, value: 0 };
    cur.count += 1;
    cur.value += parseBRLNumber(n.VALOR);
    byDayMap.set(day, cur);
  }
  const byDay = Array.from(byDayMap, ([day, { count, value }]) => ({
    day,
    count,
    value,
  })).sort((a, b) => (a.day > b.day ? 1 : -1));

  // Recentes (até 8)
  const recentes = [...(itens || [])].slice(0, 8);
  type RecentSortKey = "DATAEMISSAO" | "NUMERO" | "SERIE" | "NOME_EMITENTE" | "NOME_DESTINATARIO" | "VALOR" | "CFOP" | "IDFLUIG";
  const [recentSortKey, setRecentSortKey] = React.useState<RecentSortKey>("DATAEMISSAO");
  const [recentSortDir, setRecentSortDir] = React.useState<"asc" | "desc">("desc");

  const toggleRecentSort = (key: RecentSortKey) => {
    if (recentSortKey === key) {
      setRecentSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setRecentSortKey(key);
      setRecentSortDir("asc");
    }
  };

  const sortedRecentes = React.useMemo(() => {
    const list = [...recentes];
    const dir = recentSortDir === "asc" ? 1 : -1;
    const getValue = (n: NFE, key: RecentSortKey) => {
      switch (key) {
        case "DATAEMISSAO":
          return toDateKey(n.DATAEMISSAO) || "";
        case "NUMERO":
          return Number(n.NUMERO) || 0;
        case "SERIE":
          return Number(n.SERIE) || 0;
        case "VALOR":
          return parseBRLNumber(n.VALOR);
        case "IDFLUIG":
          return Number(n.IDFLUIG) || 0;
        case "NOME_EMITENTE":
          return n.NOME_EMITENTE || "";
        case "NOME_DESTINATARIO":
          return n.NOME_DESTINATARIO || "";
        case "CFOP":
          return n.CFOP || "";
        default:
          return "";
      }
    };
    list.sort((a, b) => {
      const av = getValue(a, recentSortKey);
      const bv = getValue(b, recentSortKey);
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv), "pt-BR", { numeric: true }) * dir;
    });
    return list;
  }, [recentes, recentSortDir, recentSortKey]);

  return (
    <div className="w-full space-y-6">
      {/* Header + Filtros */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard de NF-e</h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Período atual: {filtro?.datainicial} até {filtro?.datafinal}
          </p>
        </div>

        {/* Seleção de período */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <span className="text-sm whitespace-nowrap">De</span>
            <Input type="date" value={ini} onChange={(e) => setIni(e.target.value)} className="h-9" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm whitespace-nowrap">Até</span>
            <Input type="date" value={fim} onChange={(e) => setFim(e.target.value)} className="h-9" />
          </div>
          <Button variant="secondary" onClick={aplicarPeriodo} className="h-9 flex items-center gap-2 justify-center">
            <RefreshCw className="h-4 w-4 text-primary" /> Aplicar
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Notas</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="text-3xl font-bold">{totalNotas}</div>
            <FileText className="h-8 w-8 opacity-60 text-primary" />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <div className="text-3xl font-bold">{fmtBRL(totalValor)}</div>
            <Layers className="h-8 w-8 opacity-60 text-primary" />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Processadas
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold">{fmtBRL(valorProcessadas)}</div>
              <div className="text-xs text-muted-foreground mt-1">{qtdProcessadas} nota(s)</div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Hourglass className="h-4 w-4 text-primary" /> Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold">{fmtBRL(valorPendentes)}</div>
              <div className="text-xs text-muted-foreground mt-1">{qtdPendentes} nota(s)</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Valor por CFOP</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={byCFOP}
                margin={{ left: 24, right: 8, top: 8, bottom: 0 }} // extra espaço à esquerda p/ não cortar ticks do Y
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" hide={byCFOP.length > 8} angle={0} interval={0} tick={{ fontSize: 12, fill: PRIMARY }} />
                <YAxis
                  width={120}
                  tickMargin={6}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) =>
                    new Intl.NumberFormat("pt-BR", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(v as number)
                  }
                  tick={{ fill: PRIMARY }}
                />
                <Tooltip
                  formatter={(v: number) =>
                    new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(Number(v))
                  }
                />
                <Legend wrapperStyle={{ color: PRIMARY }} />
                <Bar dataKey="value" name="Valor" fill={PRIMARY} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Top 5 Emitentes por Valor</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topEmitentes} layout="vertical" margin={{ left: 16, right: 16, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={(v) => new Intl.NumberFormat("pt-BR").format(v as number)} />
                <YAxis type="category" dataKey="name" width={180} />
                <Tooltip formatter={(v: number) => fmtBRL(Number(v))} />
                <Legend wrapperStyle={{ color: PRIMARY }} />
                <Bar dataKey="value" name="Valor" fill={PRIMARY} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Notas por Dia (contagem e valor)</CardTitle>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={byDay} margin={{ left: 8, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fill: PRIMARY }} />
              <YAxis yAxisId="left" tickFormatter={(v) => String(v)} tick={{ fill: PRIMARY }} />
              <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => new Intl.NumberFormat("pt-BR").format(v as number)} tick={{ fill: PRIMARY }} />
              <Tooltip formatter={(v: number, n) => (n === "value" ? fmtBRL(Number(v)) : v)} />
              <Legend wrapperStyle={{ color: PRIMARY }} />
              <Line yAxisId="left" type="monotone" dataKey="count" name="Quantidade" dot={false} stroke={PRIMARY} />
              <Line yAxisId="right" type="monotone" dataKey="value" name="Valor" dot={false} stroke={PRIMARY} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recentes */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Últimas NF-e</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("DATAEMISSAO")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "DATAEMISSAO" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      EmissÇœo
                      {recentSortKey === "DATAEMISSAO" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("NUMERO")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "NUMERO" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      NÇ§mero
                      {recentSortKey === "NUMERO" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("SERIE")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "SERIE" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      SÇ¸rie
                      {recentSortKey === "SERIE" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("NOME_EMITENTE")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "NOME_EMITENTE" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      Emitente
                      {recentSortKey === "NOME_EMITENTE" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("NOME_DESTINATARIO")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "NOME_DESTINATARIO" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      DestinatÇ­rio
                      {recentSortKey === "NOME_DESTINATARIO" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("VALOR")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "VALOR" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      Valor
                      {recentSortKey === "VALOR" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("CFOP")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "CFOP" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      CFOP
                      {recentSortKey === "CFOP" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                  <th className="py-2 pr-4">
                    <button type="button" onClick={() => toggleRecentSort("IDFLUIG")} className="inline-flex items-center gap-1 hover:underline" aria-sort={recentSortKey === "IDFLUIG" ? (recentSortDir === "asc" ? "ascending" : "descending") : "none"}>
                      Fluig
                      {recentSortKey === "IDFLUIG" && (recentSortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedRecentes.map((n) => (
                  <tr key={n.CHAVE_ACESSO} className="border-b last:border-b-0">
                    <td className="py-2 pr-4">{toDateKey(n.DATAEMISSAO)}</td>
                    <td className="py-2 pr-4">{n.NUMERO}</td>
                    <td className="py-2 pr-4">{n.SERIE}</td>
                    <td className="py-2 pr-4">{n.NOME_EMITENTE}</td>
                    <td className="py-2 pr-4">{n.NOME_DESTINATARIO}</td>
                    <td className="py-2 pr-4">{fmtBRL(parseBRLNumber(n.VALOR))}</td>
                    <td className="py-2 pr-4">{n.CFOP}</td>
                    <td className="py-2 pr-4 text-primary underline">
                      <a href={`${WCMAPI.serverURL}/portal/p/1/pageworkflowview?app_ecm_workflowview_detailsProcessInstanceID=${n.IDFLUIG}`} target="_blank" rel="noreferrer">
                        {n.IDFLUIG}
                      </a>
                    </td>
                  </tr>
                ))}
                {!recentes.length && (
                  <tr>
                    <td className="py-6 text-center text-muted-foreground" colSpan={8}>
                      Nenhum registro no período.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
