import { FiscalGrid, FluigActivity, FluigField, FluigItem, FluigResponse } from "./schema";

const getField = (fields: FluigField[] | undefined, name: string): string => {
  if (!fields) return "";
  const f = fields.find((x) => x.field === name);
  return (f?.value ?? "").toString().trim();
};

const getActiveOrLastActivity = (item: FluigItem): FluigActivity | undefined => {
  const acts = item.activities ?? [];
  return acts.find((a) => a.active) ?? acts[acts.length - 1];
};

const getActivityStateName = (act?: FluigActivity): string => act?.state?.stateName || act?.state?.name || "";

export function toFiscalGridList(res: FluigResponse): FiscalGrid[] {
  const items = res?.items ?? [];
  return items.map<FiscalGrid>((item) => {
    const ff = item.formFields;

    const processNumber = getField(ff, "processNumber") || String(item.processInstanceId || "");

    const TMOV_T_CODFILIAL = getField(ff, "TMOV_T_CODFILIAL");
    const DESCRICAO_CODFILIAL = getField(ff, "DESCRICAO_CODFILIAL") || getField(ff, "DESCRICAO_CODFILIAL_XML") || getField(ff, "DESCRICAO_CODFILIALENTREGA");

    const TMOV_T_CODCFO = getField(ff, "TMOV_T_CODCFO") || getField(ff, "TMOV_T_CODCFO_XML");

    const TMOV_T_CGCCFO = getField(ff, "TMOV_T_CGCCFO") || getField(ff, "TMOV_T_CGCCFO_XML");

    const DESCRICAO_DESCCFO = getField(ff, "DESCRICAO_CODCFO") || getField(ff, "DESCRICAO_CODCFO_XML") || getField(ff, "TOC_T_DESCFO___1");

    const TMOV_T_NUMEROMOV = getField(ff, "TMOV_T_NUMEROMOV") || getField(ff, "TMOV_T_NUMEROMOV_XML");

    const TMOV_T_DATASAIDA = getField(ff, "TMOV_T_DATASAIDA");

    const TMOV_T_DATAEMISSAO = getField(ff, "TMOV_T_DATAEMISSAO") || getField(ff, "TMOV_T_DATAEMISSAO_XML");

    const TMOV_T_CODTMV = getField(ff, "TMOV_T_CODTMV");

    const VENCIMENTO = getField(ff, "TF_T_PRIMEIROVENCIMENTO");

    const SOLICITANTE = getField(ff, "nameUserCreation");

    const DESCRICAO_CODTMV = getField(ff, "DESCRICAO_CODTMV") || getField(ff, "TOC_T_DESCCODTMVNF___1");

    const STATUSNF = getField(ff, "STATUSNF");
    const TMOV_T_VALORLIQUIDO =
      getField(ff, "TMOV_T_VALORLIQUIDO") ||
      getField(ff, "TMOV_T_VALORNF") || // fallback comum
      getField(ff, "TF_T_TOTALNOTA") ||
      getField(ff, "TMOV_T_VALORNF_XML");

    const ATIVIDADE = getActivityStateName(getActiveOrLastActivity(item));

    return {
      processNumber,
      TMOV_T_CODFILIAL,
      DESCRICAO_CODFILIAL,
      TMOV_T_CODCFO,
      TMOV_T_CGCCFO,
      DESCRICAO_DESCCFO,
      TMOV_T_NUMEROMOV,
      TMOV_T_DATASAIDA,
      TMOV_T_DATAEMISSAO,
      TMOV_T_CODTMV,
      DESCRICAO_CODTMV,
      TMOV_T_VALORLIQUIDO,
      ATIVIDADE,
      VENCIMENTO,
      SOLICITANTE,
      STATUSNF
    };
  });
}

const pickFirst = (...vals: Array<string | null | undefined>) => {
  for (const v of vals) {
    if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
  }
  return "";
};

// Converte o dataset SQL (gridSolicitacoesXML) em FiscalGrid
export function toFiscalGridListFromSql(rows: any[]): FiscalGrid[] {
  return rows.map((row) => {
    return {
      processNumber: pickFirst(row.NUM_PROCES, row.processNumber),
      TMOV_T_CODFILIAL: pickFirst(row.TMOV_T_CODFILIAL),
      DESCRICAO_CODFILIAL: pickFirst(row.DESCRICAO_CODFILIAL, row.DESCRICAO_CODFILIAL_XML, row.DESCRICAO_CODFILIALENTREGA),
      TMOV_T_CODCFO: pickFirst(row.TMOV_T_CODCFO, row.TMOV_T_CODCFO_XML),
      TMOV_T_CGCCFO: pickFirst(row.TMOV_T_CGCCFO, row.TMOV_T_CGCCFO_XML),
      DESCRICAO_DESCCFO: pickFirst(row.DESCRICAO_CODCFO, row.DESCRICAO_CODCFO_XML),
      TMOV_T_NUMEROMOV: pickFirst(row.TMOV_T_NUMEROMOV, row.TMOV_T_NUMEROMOV_XML),
      TMOV_T_DATASAIDA: pickFirst(row.TMOV_T_DATASAIDA),
      TMOV_T_DATAEMISSAO: pickFirst(row.TMOV_T_DATAEMISSAO, row.TMOV_T_DATAEMISSAO_XML),
      TMOV_T_CODTMV: pickFirst(row.TMOV_T_CODTMV),
      DESCRICAO_CODTMV: pickFirst(row.DESCRICAO_CODTMV),
      TMOV_T_VALORLIQUIDO: pickFirst(row.TMOV_T_VALORLIQUIDO, row.TMOV_T_VALORNF, row.TF_T_TOTALNOTA, row.TMOV_T_VALORNF_XML),
      ATIVIDADE: pickFirst(row.DES_ESTADO),
      VENCIMENTO: pickFirst(row.TMOVPAGTO_T_DATAVENCIMENTO),
      SOLICITANTE: pickFirst(row.nameUserCreation),
      STATUSNF: pickFirst(row.STATUSNF),
      HISTORICO: pickFirst(row.HISTORICO)

    };
  });
}
