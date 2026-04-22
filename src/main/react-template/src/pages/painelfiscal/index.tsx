import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useSolicitacoesFiscaisOptionsHook } from "./hooks/data/useSolicitacoesFiscaisData";
import { Button } from "@/components/ui/button";
import { FileText, Filter, SigmaIcon } from "lucide-react";
import useSolicitacoesFiscais from "./hooks/useSolicitacoesFiscais";
import { NFE, useSolicitacoesFiscaisStore } from "./store/SolicitacoesFiscaisStore";
import { useCallback, useState, useMemo, useEffect } from "react";
import { FiscalGrid } from "./transform/schema";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/common/Datatablev2";
import FiltroFiscal from "./components/FiltroSolicitacao";
import { FormField, StatCard } from "@/components/common";
import { WCMAPI } from "@/api/apiConfig";

export default function PainelFiscal() {
  const { getdata } = useSolicitacoesFiscais();

  const itens = useSolicitacoesFiscaisStore((s) => s.items);

  const getRowId = useCallback((n: FiscalGrid) => String(n.processNumber), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectedItems = useMemo(() => itens.filter((r) => selectedSet.has(getRowId(r))), [itens, selectedSet, getRowId]);
  const setSelectedItem = useSolicitacoesFiscaisStore((s) => s.setSelectedItem);
  const [filtro, setFiltro] = useState("Todos");

  const [itensFiltrados, setItensFiltrados] = useState<FiscalGrid[]>(itens);

  useEffect(() => {
    setItensFiltrados(itens);
    setFiltro("Todos");
    setSelectedIds([]);
    setSelectedItem([]);
  }, [itens]);
  const parseBRLNumber = (v: unknown): number => {
    if (typeof v === "number") return v;
    if (v == null) return 0;

    let s = String(v).trim();
    if (!s) return 0;

    s = s.replace(/[^\d.,-]/g, "");

    const hasComma = s.includes(",");
    const hasDot = s.includes(".");

    if (hasComma && hasDot) {
      s = s.replace(/\./g, "").replace(",", ".");
    } else if (hasComma && !hasDot) {
      s = s.replace(",", ".");
    }

    const n = Number(s);
    return Number.isFinite(n) ? n : 0;
  };

  const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

  // seu useMemo ajustado
  const { totalValor, selValor } = useMemo(() => {
    const totalValorRaw = itens.reduce((acc, r) => acc + parseBRLNumber(r.TMOV_T_VALORLIQUIDO), 0);
    const selValorRaw = selectedItems.reduce((acc, r) => acc + parseBRLNumber(r.TMOV_T_VALORLIQUIDO), 0);

    return {
      totalValor: round2(totalValorRaw),
      selValor: round2(selValorRaw),
    };
  }, [itens, selectedItems]);

  const fmtBRL = (n: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 }).format(n);

  const columns: ColumnDef<FiscalGrid>[] = useMemo(
    () => [
      {
        accessorKey: "processNumber",
        header: "Solicitação",
        size: 150,
        meta: { filterType: "text", placeholder: "No." },
        cell: ({ getValue }) => {
          const value = String(getValue() ?? "");
          return (
            <a className="text-primary underline" href={`${WCMAPI.serverURL}/portal/p/1/pageworkflowview?app_ecm_workflowview_detailsProcessInstanceID=${value}`} target="_blank" rel="noreferrer">
              {value}
            </a>
          );
        },
      },
      { accessorKey: "ATIVIDADE", header: "Etapa", size: 80, meta: { filterType: "text" } },
      { accessorKey: "SOLICITANTE", header: "Solicitante", size: 120, meta: { filterType: "text" } },
      { accessorKey: "VENCIMENTO", header: "Vencimento", size: 120, meta: { filterType: "text" } },

      { accessorKey: "DESCRICAO_CODFILIAL", header: "Filial", size: 180, meta: { filterType: "text" } },
      { accessorKey: "TMOV_T_CGCCFO", header: "Cnpj", size: 120, meta: { filterType: "text" } },
      {
        accessorKey: "DESCRICAO_DESCCFO",
        header: "Fornecedor",
        size: 300,
        meta: { filterType: "text" },
        cell: ({ row }) => {
          const n = row.original as FiscalGrid;
          return n.TMOV_T_CODCFO + " - " + n.DESCRICAO_DESCCFO;
        },
      },
      { accessorKey: "TMOV_T_NUMEROMOV", header: "NF", size: 110, meta: { filterType: "text" } },
      { accessorKey: "TMOV_T_DATASAIDA", header: "Data Entrada", size: 110, meta: { filterType: "text" } },
      { accessorKey: "TMOV_T_DATAEMISSAO", header: "Data Emissao", size: 110, meta: { filterType: "text" } },
      { accessorKey: "TMOV_T_CODTMV", header: "CodTmv", size: 110, meta: { filterType: "text" } },
      { accessorKey: "DESCRICAO_CODTMV", header: "Tipo Movimento", size: 110, meta: { filterType: "text" } },
      { accessorKey: "TMOV_T_VALORLIQUIDO", header: "Valor", size: 110, meta: { filterType: "number", placeholder: ">= 0" } },
      { accessorKey: "STATUSNF", header: "Status NF", size: 110, meta: { filterType: "text" } },
      { accessorKey: "HISTORICO", header: "Histórico", size: 300, meta: { filterType: "text" } },
    ],
    []
  );

  const { etapas } = useMemo(() => {
    let objEtapas = new Map();

    objEtapas.set("Todos", { value: "Todos", label: "Todos" });

    itens.forEach((item) => {
      objEtapas.set(item.ATIVIDADE, { value: item.ATIVIDADE, label: item.ATIVIDADE });
    });

    return {
      etapas: Array.from(objEtapas.values()).sort((a, b) => a.label.localeCompare(b.label)),
    };
  }, [itens]);

  const leftActions = useMemo(
    () => (
      <div key="filtros" className="flex flex-wrap items-end gap-3 w-full">
        <div className="flex h-full items-end gap-2 flex-1 min-w-[260px]">
          <FormField
            id="tipo-etapaSolicitacao"
            label="Etapa Solicitação"
            type="select"
            options={etapas || []}
            value={filtro}
            onChange={(value) => {
              console.log("filtro etapa", value);
              const v = (value ?? "").toString();
              if (v === "Todos" || v === "TODOS") {
                setItensFiltrados(itens);
              } else {
                setItensFiltrados(itens.filter((i) => i.ATIVIDADE === v));
              }
              setFiltro(v);
            }}
            className="w-full md:w-40"
          />
        </div>
      </div>
    ),
    [filtro, setFiltro, etapas]
  );

  return (
    <div className="p-2 md:p-3 space-y-2">
      <Card>
        <CardContent>
          <div key="filtros" className="grid w-full max-w-[1100px] grid-cols-1 gap-3 sm:grid-cols-6 md:auto-cols-max md:grid-flow-col md:items-end">
            <FiltroFiscal></FiltroFiscal>
            <div className="flex h-full items-end">
              <Button variant="secondary" onClick={getdata} className="w-full sm:w-auto">
                <Filter className="mr-2 h-4 w-4" />
                Aplicar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 pt-4">
            <StatCard key="totalnotas" title="Total de notas" value={fmtBRL(totalValor)} icon={<SigmaIcon className="h-4 w-4 text-primary" />} description="Total de Notas no Período" valueClassName="tabular-nums" />
            {selValor > 0 && <StatCard key="TotalSelecionado" title="Total Selecionado" icon={<FileText className="h-4 w-4 text-primary" />} value={fmtBRL(selValor)} description="Total Selecionado" valueClassName="tabular-nums" />}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm h-[80vh] w-full overflow-hidden">
        {/* Flex + min-h-0 evita barras duplicadas; DataTable controla o scroll interno */}

        <CardContent className="p-2 h-full flex flex-col min-h-0">
          <div className="h-full min-h-0">
            <div className="w-[full] mx-auto h-full">
              <DataTable<FiscalGrid>
                data={itensFiltrados}
                columns={columns}
                getRowId={getRowId}
                leftActions={leftActions}
                selectedRowIds={selectedIds}
                onSelectionChange={(ids) => {
                  setSelectedIds(ids);
                  const setIds = new Set(ids);
                  const items = itens.filter((r) => setIds.has(getRowId(r)));
                  setSelectedItem(items);
                }}
                searchable
                enableColumnFilters
                paginated
                pageSize={100}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
