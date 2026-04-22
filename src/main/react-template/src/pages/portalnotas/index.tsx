// =========================
// File: src/app/portal/PortalNotas.tsx
// =========================
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useMemo, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CircleDollarSignIcon, FileText, Filter, SigmaIcon, CheckCircle2, Hourglass, InboxIcon } from "lucide-react";
import { StatCard, ActionButtonConfig, ActionButtons } from "@/components/common";
import type { ColumnDef } from "@tanstack/react-table";
import FiltroNfe from "./components/FiltroNfe";
import { useNotasStore } from "./store/useNotasStore";
import usePainelFiscal from "./hooks/usePainelFiscal";
import { toast } from "sonner";
import useGetDadosNFE from "./hooks/useGetDadosNFE";
import { DataTable } from "@/components/common/Datatablev2";
import { NFE } from "./transform/schema";
import { WCMAPI } from "@/api/apiConfig";

// Util para nÃºmeros BR (caso VALOR venha como "1.234,56")
const parseBRL = (v?: number | string) => {
  if (typeof v === "number") return v;
  if (!v) return 0;
  let s = String(v).trim();
  s = s.replace(/[\sR$]/g, "").replace(/[^\d.,-]/g, "");
  const hasComma = s.includes(",");
  const hasDot = s.includes(".");
  if (hasComma && hasDot) s = s.replace(/\./g, "").replace(",", ".");
  else if (hasComma) s = s.replace(",", ".");
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
};

const formatCurrencyBRL = (v?: number | string) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(parseBRL(v));

const formatDate = (iso?: string) => {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-BR");
};

const maskCnpj = (cnpj?: string) => {
  if (!cnpj) return "-";
  const s = cnpj.replace(/\D/g, "").padStart(14, "0");
  return s.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
};

type ViewFilter = "original" | "pendente" | "recebido";

export default function PortalNotas() {
  const itens = useNotasStore((s) => s.items);
  const setSelectedItem = useNotasStore((s) => s.setSelectedItem);
  const { searchnf, getMinVencimentoFromXmlBase64 } = usePainelFiscal();
  const { getnfedata } = useGetDadosNFE();

  const getRowId = useCallback((n: NFE) => String(n.CHAVE_ACESSO), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectedItems = useMemo(() => itens.filter((r) => selectedSet.has(getRowId(r))), [itens, selectedSet, getRowId]);

  const [viewFilter, setViewFilter] = useState<ViewFilter>("original");

  const syncStoreSelection = useCallback(() => {
    setSelectedItem(selectedItems);
  }, [selectedItems, setSelectedItem]);

  const { totalCount, totalValor, selCount, selValor, movCount, movValor, pendFluigCount, pendFluigValor, recFluigCount, recFluigValor } = useMemo(() => {
    const totalValor = itens.reduce((acc, r) => acc + parseBRL(r.VALOR), 0);
    const selValor = selectedItems.reduce((acc, r) => acc + parseBRL(r.VALOR), 0);

    const isProcessed = (r: NFE) => r.IDMOV !== undefined && r.IDMOV !== null && String(r.IDMOV).trim() !== "" && r.IDMOV !== "-1" && r.IDMOV !== "-" && r.IDMOV !== "0";
    const movCount = itens.reduce((acc, r) => acc + (isProcessed(r) ? 1 : 0), 0);
    const movValor = itens.reduce((acc, r) => acc + (isProcessed(r) ? parseBRL(r.VALOR) : 0), 0);

    const hasFluig = (r: NFE) => {
      const v = String(r.IDFLUIG ?? "").trim();
      return v !== "" && v !== "0";
    };
    const pendFluigCount = itens.reduce((acc, r) => acc + (!hasFluig(r) ? 1 : 0), 0);
    const pendFluigValor = itens.reduce((acc, r) => acc + (!hasFluig(r) ? parseBRL(r.VALOR) : 0), 0);

    const recFluigCount = itens.reduce((acc, r) => acc + (hasFluig(r) ? 1 : 0), 0);
    const recFluigValor = itens.reduce((acc, r) => acc + (hasFluig(r) ? parseBRL(r.VALOR) : 0), 0);

    return {
      totalCount: itens.length,
      totalValor,
      selCount: selectedItems.length,
      selValor,
      movCount,
      movValor,
      pendFluigCount,
      pendFluigValor,
      recFluigCount,
      recFluigValor,
    };
  }, [itens, selectedItems]);

  const filteredData = useMemo(() => {
    if (viewFilter === "pendente") {
      return itens.filter((r) => {
        const v = String(r.IDFLUIG ?? "").trim();
        return v === "" || v === "0";
      });
    }

    if (viewFilter === "recebido") {
      return itens.filter((r) => {
        const v = String(r.IDFLUIG ?? "").trim();
        return v !== "" && v !== "0";
      });
    }
    return itens; // original
  }, [viewFilter, itens]);

  const columns: ColumnDef<NFE>[] = useMemo(
    () => [
      {
        id: "actions",
        header: "Acoes",
        size: 80,
        cell: ({ row }) => {
          const n = row.original as NFE;
          const actions: ActionButtonConfig[] = [{ type: "custom", label: "", tooltip: "Ver NF", icon: <FileText />, onClick: () => searchnf(n.TIPODOC, n.CHAVE_ACESSO) }];
          return <ActionButtons actions={actions} maxVisibleActions={1} />;
        },
        enableSorting: false,
      },
      {
        accessorKey: "STATUSNF",
        header: "Status",
        cell: ({ getValue }) => {
          const iscancelled = String(getValue() ?? "") !== "100";
          return (
            <Badge variant="default" className={"font-medium " + (iscancelled ? "bg-red-600" : "bg-green-600")}>
              {iscancelled ? "Cacelada" : "Autorizada"}
            </Badge>
          );
        },
        size: 90,
        meta: { filterType: "text" },
      },
      {
        accessorKey: "TIPODOC",
        header: "Tipo",
        cell: ({ getValue }) => (
          <Badge variant="secondary" className="font-medium">
            {String(getValue() ?? "-")}
          </Badge>
        ),
        size: 90,
        meta: { filterType: "text" },
      },
      {
        accessorKey: "VALOR",
        header: "Valor",
        cell: ({ getValue }) => <span className="tabular-nums">{formatCurrencyBRL(getValue() as number | string)}</span>,
        meta: { className: "text-right", filterType: "number", placeholder: ">= 0" },
        size: 120,
      },
      { accessorKey: "CFOP", header: "CFOP", meta: { className: "font-mono text-xs", filterType: "text" }, size: 80 },
      { accessorKey: "NUMERO", header: "NF", size: 90, meta: { filterType: "text" } },
      { accessorKey: "SERIE", header: "Serie", size: 80, meta: { filterType: "text" } },
      { accessorKey: "CNPJ_EMITENTE", header: "CNPJ Emit.", cell: ({ getValue }) => maskCnpj(String(getValue() ?? "")), size: 160, meta: { filterType: "text" } },
      { accessorKey: "CNPJ_DESTINATARIO", header: "CNPJ Dest.", cell: ({ getValue }) => maskCnpj(String(getValue() ?? "")), size: 160, meta: { filterType: "text" } },
      { accessorKey: "DATAEMISSAO", header: "Emissao", cell: ({ getValue }) => formatDate(String(getValue() ?? "")), size: 120, meta: { filterType: "text" } },
      {
        accessorKey: "DATAVENCIMENTO",
        header: "Vencimento",
        cell: ({ row, getValue }) => {
          const nfe = row.original as NFE;
          const base64Xml = (nfe as any).BASE64;
          const fallback = String(getValue() ?? "");

          const menorVencimento = getMinVencimentoFromXmlBase64(base64Xml, fallback);

          return formatDate(menorVencimento);
        },
        size: 120,
        meta: { filterType: "text" },
      },

      { accessorKey: "NOME_EMITENTE", header: "Emitente", size: 260, meta: { filterType: "text" } },
      { accessorKey: "IDMOV", header: "ID RM", size: 110, meta: { filterType: "text" } },
      {
        accessorKey: "IDFLUIG",
        header: "ID Fluig",
        size: 110,
        meta: { filterType: "text" },
        cell: ({ getValue }) => {
          const value = String(getValue() ?? "");
          return (
            <a className="text-primary underline" href={`${WCMAPI.serverURL}/portal/p/1/pageworkflowview?app_ecm_workflowview_detailsProcessInstanceID=${value}`} target="_blank" rel="noreferrer">
              {value}
            </a>
          );
        },
      },
      {
        accessorKey: "CHAVE_ACESSO",
        header: "Chave de Acesso",
        meta: { filterType: "text" },
        cell: ({ getValue }) => {
          const value = String(getValue() ?? "");
          return (
            <div className="flex items-center gap-2 max-w-[260px]">
              <code className="text-xs truncate">{value}</code>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard?.writeText(value);
                  toast.success("copiado");
                }}
              >
                Copiar
              </Button>
            </div>
          );
        },
        size: 300,
      },
    ],
    [searchnf]
  );

  return (
    <div className="p-2 md:p-3 space-y-2">
      <Card>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 pt-4">
            <div role="button" className="cursor-default" onClick={() => setViewFilter("original")}>
              <StatCard key="valortotal" title="Valor Total" icon={<CircleDollarSignIcon className="h-4 w-4 text-primary" />} value={formatCurrencyBRL(totalValor)} description={`${totalCount} notas no período`} valueClassName="tabular-nums" />
            </div>

            <div role="button" className="cursor-pointer" onClick={() => setViewFilter("recebido")} title="Filtrar recebidas (com IDFLUIG)">
              <StatCard key="totalEntradaNotaValor" title="Total Processado R$" icon={<CircleDollarSignIcon className="h-4 w-4 text-primary" />} value={formatCurrencyBRL(movValor)} description={`${movCount} notas processadas`} valueClassName="tabular-nums" />
            </div>

            <div role="button" className="cursor-pointer" onClick={() => setViewFilter("pendente")} title="Pendente Processamento">
              <StatCard key="pendentes" title="Não lançadas (Fluig)" icon={<Hourglass className="h-4 w-4 text-primary" />} value={`${formatCurrencyBRL(pendFluigValor)}`} description={`${pendFluigCount} notas pendentes`} valueClassName="tabular-nums" />
            </div>

            {selCount > 0 && <StatCard key="valortotalSelecionado" title="Valor Selecionado" icon={<CircleDollarSignIcon className="h-4 w-4 text-primary" />} value={formatCurrencyBRL(selValor)} description={`${selCount} selecionada(s)`} valueClassName="tabular-nums" />}
          </div>
        </CardContent>
      </Card>
      <Card className="shadow-sm h-[10vh] w-full overflow-hidden">
        <CardContent className="p-2 h-full flex flex-col min-h-0">
          <div className="h-full min-h-0 ">
            <div className="w-[full] mx-auto h-full">
              <div key="filtros" className="flex items-end gap-2 w-full overflow-x-auto">
                <div className="flex items-center gap-x-3 shrink-0">
                  <FiltroNfe />
                </div>

                <div className="flex h-full items-end gap-2 shrink-0">
                  <Button variant="secondary" onClick={getnfedata} className="w-full sm:w-auto">
                    <Filter className="mr-2 h-4 w-4" />
                    Aplicar
                  </Button>

                  {viewFilter !== "original" && (
                    <Button variant="ghost" onClick={() => setViewFilter("original")} className="w-full sm:w-auto">
                      <InboxIcon className="mr-2 h-4 w-4" />
                      Limpar filtro
                    </Button>
                  )}
                </div>

                <div className="flex h-full items-end shrink-0">
                  {selectedIds.length > 0 && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setSelectedIds([]);
                        setSelectedItem([]);
                      }}
                    >
                      Limpar Seleção
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="shadow-sm h-[80vh] w-full overflow-hidden">
        <CardContent className="p-2 h-full flex flex-col min-h-0">
          <div className="h-full min-h-0">
            <div className="w-[full] mx-auto h-full">
              <DataTable<NFE>
                data={filteredData}
                columns={columns}
                getRowId={getRowId}
                selectedRowIds={selectedIds}
                onSelectionChange={(ids) => {
                  setSelectedIds(ids);
                  const setIds = new Set(ids);
                  const items = itens.filter((r) => setIds.has(getRowId(r)));
                  setSelectedItem(items);
                }}
                searchable
                leftActions={<></>}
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
