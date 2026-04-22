import { WCMAPI } from "../apiConfig";
import fluigApi from "../axios/fluigApi";

export type CreateCardPayload = Record<string, any>;

export type FluigValue = { fieldId: string; value: string | null };
export type FluigCard = {
  cardId: number;
  values: FluigValue[];
};
export const STATUS_FIELD = "TF_T_STATUSSOLICITACAO";

export async function createCard(documentId: string, payload: CreateCardPayload) {
  return await fluigApi.post(`/ecm-forms/api/v2/cardindex/${documentId}/cards`, payload);
}

export async function updateCard(documentId: string, cardId: string, payload: CreateCardPayload) {
  return await fluigApi.put(`/ecm-forms/api/v2/cardindex/${documentId}/cards/${cardId}`, payload);
}
export async function getCard(documentId: string, cardId: string | number): Promise<any> {
  const response = await fluigApi.get<FluigCard>(`/ecm-forms/api/v2/cardindex/${documentId}/cards/${cardId}`);
  return response;
}

export async function deleteCard(documentId: string, cardId: string | number): Promise<void> {
  await fluigApi.delete<void>(`/ecm-forms/api/v2/cardindex/${documentId}/cards/${cardId}`);
}

export function getField(card: FluigCard, fieldId: string): string | null {
  return card.values.find((v) => v.fieldId === fieldId)?.value ?? null;
}
