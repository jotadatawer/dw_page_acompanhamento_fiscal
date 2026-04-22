import { WCMAPI } from "../apiConfig";
import fluigApi from "../axios/fluigApi";

export function getConsultaSqlService<T>(consulta: string, parameters: string[], sistema = "G") {
  const { apiInvoke, consultaSqlRM } = WCMAPI;
  const endpoint = `${consultaSqlRM}${consulta}/0/${sistema}?parameters=${parameters.join(";")}`;

  return fluigApi.post(apiInvoke, {
    serviceCode: "APIRM",
    tenantCode: "1",
    endpoint,
    method: "GET",
  });
}
