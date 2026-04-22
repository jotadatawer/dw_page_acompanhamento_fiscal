// axios/interceptors.ts
import axios, { AxiosError, AxiosResponse, type InternalAxiosRequestConfig } from "axios";

/** Extrai path + query para assinatura OAuth, a partir de baseURL + url */
function resolveResourcePath(config: InternalAxiosRequestConfig) {
  const base = config.baseURL ? config.baseURL.replace(/\/$/, "") : "";
  const url = config.url ?? "";
  const full = `${base}${url}`;
  try {
    // suporta base relativa usando origin do browser
    const u = new URL(full, window.location.origin);
    return `${u.pathname}${u.search}` || "/";
  } catch {
    // fallback: devolve a concatenação crua
    return full || "/";
  }
}

/** Adiciona header OAuth */
export async function oauthRequestInterceptor(config: InternalAxiosRequestConfig) {
  const resourcePath = resolveResourcePath(config);
  const method = (config.method ?? "GET").toUpperCase();
  

  return config;
}

/** Adiciona Bearer e Content-Type padrão (se houver token) */
export function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  const token = localStorage.getItem("token");
  if (token) {
    if ((config.headers as any)?.set) {
      (config.headers as any).set("Authorization", `Bearer ${token}`);
      (config.headers as any).set("Content-Type", "application/json");
      (config.headers as any).set("Accept", "application/json");
    } else {
      (config.headers as any) = {
        ...(config.headers as any),
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      };
    }
  }
  return config;
}

/** type-guards / helpers */
const hasItemsList = (d: any): d is { items: any[]; hasNext: boolean } => d && Array.isArray(d.items);

const hasValuesList = (d: any): d is { values: any[] } => d && Array.isArray(d.values);

const hasContentValues = (d: any) => d?.content && Array.isArray(d.content.values);

/** Interceptor de SUCESSO: devolve sempre o PAYLOAD (nunca AxiosResponse) */
export function responseInterceptor(response: AxiosResponse) {
  const data = response.data;
  
  if (hasItemsList(data)) {
    return data; // payload já pronto
  }

  if (hasValuesList(data)) {
    return data; // payload já pronto
  }

  // 2) Formato "OK" com content.result (string JSON)
  if (data?.message?.message === "OK" && typeof data?.content?.result === "string") {
    try {
      const parsed = JSON.parse(data.content.result);
      if (parsed?.code) {
        // backend sinalizou erro dentro do JSON
        throw new AxiosError(parsed.message || "Erro Fluig", undefined, response.config, response.request, response);
      }
      return parsed; // payload parseado
    } catch {
      // se não for JSON válido, devolve a string bruta
      return data.content.result;
    }
  }

  // 3) Formato com content.values[0]
  if (hasContentValues(data)) {
    const first = data.content.values[0] ?? {};
    if (first?.ERRO) {
      throw new AxiosError(String(first.ERRO), undefined, response.config, response.request, response);
    }
    // alguns endpoints retornam o resultado útil em content/values
    // devolvemos o content inteiro (ou ajuste aqui se preferir só values)
    return data.content;
  }

  // 4) 204 No Content / payloads simples
  // Garante que nunca retornamos undefined (evita erros no React Query v5)
  return data ?? {};
}

/** Interceptor de ERRO: normaliza e SEMPRE rejeita a promise */
export function errorInterceptor(error: any) {
  if (axios.isAxiosError(error)) {
    // tenta extrair mensagens comuns do backend
    const d = error.response?.data as any;
    const msg = d?.message?.message || d?.message || d?.error || d?.content?.values?.[0]?.ERRO || error.message || "Erro na requisição";

    return Promise.reject(new AxiosError(msg, error.code, error.config, error.request, error.response));
  }
  return Promise.reject(error);
}
