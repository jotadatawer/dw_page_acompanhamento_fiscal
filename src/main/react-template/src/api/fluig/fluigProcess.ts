import fluigApi from "../axios/fluigApi";
export type ProcessPayload = Record<string, any>;

export async function createProces(defprocess: string, body: ProcessPayload) {
  return await fluigApi.post(`/process-management/api/v2/processes/${defprocess}/start`, body);
}

export async function getprocess(filter: string) {
  return await fluigApi.get(`/process-management/api/v2/requests?` + filter);
}
