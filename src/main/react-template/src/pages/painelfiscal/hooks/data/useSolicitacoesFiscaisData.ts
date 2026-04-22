import { runSqlFluig } from "@/api/services/runSqlFluig";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSolicitacoesFiscaisStore } from "../../store/SolicitacoesFiscaisStore";
import { toFiscalGridListFromSql } from "../../transform/FluigToPanelData";
import { gridSolicitacoesNotaFiscalXML, gridSolicitacoesXML } from "./sql";

const statusMap: Record<string, number> = {
  OPEN: 0,
  FINALIZED: 2,
};

function buildWhereClause(tipoProcesso: string, datainicial?: string, datafinal?: string, tipo?: string) {
  const parts: string[] = [];
  if (tipoProcesso) {
    parts.push(`AND PROCES_WORKFLOW.COD_DEF_PROCES = '${tipoProcesso}'`);
  }
  if (datainicial) {
    parts.push(`AND TMOV_T_DATAEMISSAO >= '${datainicial}'`);
  }
  if (datafinal) {
    parts.push(`AND TMOV_T_DATAEMISSAO <= '${datafinal}'`);
  }
  if (tipo && tipo !== "ALL") {
    const status = statusMap[tipo] ?? null;
    if (status !== null) parts.push(`AND PROCES_WORKFLOW.STATUS = ${status}`);
  }
  return parts.join("\n        ");
}

export function useSolicitacoesFiscaisOptionsHook() {
  const { tipoProcesso, datainicial, datafinal, tipo } = useSolicitacoesFiscaisStore((s) => s.filtro);

  const {
    data: rows = [],
    isLoading,
    error,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["SolicitacoesFiscais", tipoProcesso, datainicial, datafinal, tipo],
    queryFn: async () => {
      const where = buildWhereClause(tipoProcesso, datainicial, datafinal, tipo);
      const sql = tipoProcesso == "entrada_de_nota_fiscal" ? gridSolicitacoesNotaFiscalXML(where) : gridSolicitacoesXML(where);
      const res = await runSqlFluig(sql);
      const values = (res as any)?.values ?? (res as any)?.data?.values ?? [];
      return values;
    },
    select: (values) => toFiscalGridListFromSql(values as any[]),
    enabled: false,
  });

  const localSolicitacoesFiscaisOptions = React.useMemo(() => rows, [rows]);

  return {
    rows,
    localSolicitacoesFiscaisOptions,
    localSolicitacoesFiscaisLoading: isLoading,
    localSolicitacoesFiscaisSuccess: isSuccess,
    localSolicitacoesFiscaisError: error,
    localSolicitacoesFiscaisRefetch: refetch,
  };
}
