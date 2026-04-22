
// id pode vir do backend (ex.: cardId) — mantenho opcional
export type NFE = {
  CHAVE_ACESSO: string;
  TIPODOC: string;
  VALOR: string;
  CFOP: string;
  NUMERO: string;
  SERIE: string;
  CNPJ_EMITENTE: string;
  CNPJ_DESTINATARIO: string;
  DATAEMISSAO: string;
  DATAVENCIMENTO: string;
  NATOP: string;
  NOME_EMITENTE: string;
  NOME_DESTINATARIO: string;
  IDMOV: string;
  IDFLUIG: string;
};

export type Filtro = {
  datainicial: string;
  datafinal: string;
  tipo?: string;
  termo?: string;
  chaveacesso?: string;

};