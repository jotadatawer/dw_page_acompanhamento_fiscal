import { encode } from "punycode";
import fluigApi from "../axios/fluigApi";

export async function getAgendamentosForms(documentId: string, filter) {
  return await fluigApi.get(`/ecm-forms/api/v2/cardindex/${documentId}/cards?$filter=${encodeURI(filter)}`);
}
