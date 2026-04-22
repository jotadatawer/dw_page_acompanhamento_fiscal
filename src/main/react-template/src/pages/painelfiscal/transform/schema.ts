export type FiscalGrid = {
  processNumber: string;
  TMOV_T_CODFILIAL: string;
  DESCRICAO_CODFILIAL: string;
  TMOV_T_CODCFO: string;
  TMOV_T_CGCCFO: string;
  DESCRICAO_DESCCFO: string;
  TMOV_T_NUMEROMOV: string;
  TMOV_T_DATASAIDA: string;
  TMOV_T_DATAEMISSAO: string;
  TMOV_T_CODTMV: string;
  DESCRICAO_CODTMV: string;
  TMOV_T_VALORLIQUIDO: string;
  ATIVIDADE: string;
  VENCIMENTO?: string;
  SOLICITANTE?: string;
  STATUSNF?: string
  HISTORICO?: string

};

export type FluigField = { field: string; value: string | null | undefined };
export type FluigActivity = {
  active?: boolean;
  state?: { stateName?: string; name?: string };
  deadlineDate?: string;
};
export type FluigItem = {
  processInstanceId: number;
  activities?: FluigActivity[];
  formFields?: FluigField[];
};
export type FluigResponse = { items?: FluigItem[] };
