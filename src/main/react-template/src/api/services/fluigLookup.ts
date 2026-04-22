/* eslint-disable no-control-regex */
import { WCMAPI } from "../apiConfig";
import fluigApi from "../axios/fluigApi";


/**
 * Mapeia o(s) elemento(s) do XML para o objeto de saída.
 * - recordTag: nome do elemento que representa UM registro (ex.: "GCOLIGADA").
 * - fieldMap: mapeia as chaves do objeto de saída para tags do XML.
 *   Se não informar, tenta inferir lendo todos os filhos diretos do recordTag.
 */
export type XmlMapping<T> = {
  recordTag: string;
  fieldMap?: Partial<Record<keyof T, string>>;
};

/**
 * Opções da busca genérica no Fluig DataSet.
 */
export type LookupOptions<T> = {
  /** DataServerName, ex.: "GlbFilialData" */
  dataServerName: string;
  /** Filtro SQL-like. Default: "1=1" */
  filtro?: string;
  /** Contexto Fluig, ex.: "CODCOLIGADA=1;CODUSUARIO=integracaoFluig;" */
  contexto?: string;
  /** Config de mapeamento XML -> objeto */
  xml: XmlMapping<T>;
  /** Campo no payload de retorno onde está a string XML (se seu dataset retornar diferente, ajuste aqui) */
  responsePath?: (raw: any) => string | undefined;
};

/**
 * Utilidade interna: acessa caminho padrão response.data.content.values[0].response
 */
function defaultResponsePath(raw: any): string | undefined {
  return raw?.data?.content?.values?.[0]?.response;
}

/**
 * Faz o POST no dataset do Fluig para o service wsReadLookUpView
 */
async function callFluigDataset(
  dataServerName: string,
  filtro: string,
  contexto: string
) {
  const filtros = `\n\n (${filtro})`;
  const body = JSON.stringify({
    name: "wsReadLookUpView",
    fields: null,
    constraints: [
      {
        _field: "dataServerName",
        _initialValue: dataServerName,
        _finalValue: dataServerName,
        _type: 1,
      },
      {
        _field: "filtro",
        _initialValue: filtros,
        _finalValue: filtros,
        _type: 1,
      },
      {
        _field: "contexto",
        _initialValue: contexto,
        _finalValue: contexto,
        _type: 1,
      },
    ],
    order: null,
  });

  return fluigApi.request({
    url: WCMAPI.dataSet,
    method: "POST",
    data: body,
  });
}

/**
 * Lê o texto de uma subtag do elemento; retorna "" quando não existir.
 */
function readTagText(el: Element, tagName: string): string {
  const node = el.getElementsByTagName(tagName)?.[0];
  return node ? node.textContent?.trim() ?? "" : "";
}


function cleanXMLString(xml: string) {
  // Remove caracteres de controle não permitidos no XML
  return xml.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");

}

/**
 * Faz o parse do XML para um array de T, usando recordTag e fieldMap (ou inferência).
 */
function parseXmlToArray<T>(xmlString: string, mapping: XmlMapping<T>): T[] {
  try {
    const parser = new DOMParser();

    const safeXmlString = cleanXMLString(xmlString);


    const xmlDoc = parser.parseFromString(safeXmlString, "application/xml");

    // Erro de parser?
    const parserError = xmlDoc.getElementsByTagName("parsererror");
    if (parserError.length > 0) {
      console.error("Erro ao fazer parse do XML:", parserError[0].textContent);
      return [];
    }

    const items = Array.from(xmlDoc.getElementsByTagName(mapping.recordTag));

    // Se NÃO houver fieldMap, faz inferência: pega todos os filhos diretos (tags) do recordTag
    if (!mapping.fieldMap || Object.keys(mapping.fieldMap).length === 0) {
      return items.map((item) => {
        const out: Record<string, string> = {};
        Array.from(item.children).forEach((child) => {
          // Usa o nome da tag como chave
          out[child.tagName as keyof T as string] =
            child.textContent?.trim() ?? "";
        });
        return out as T;
      });
    }

    // Com fieldMap explícito
    const fieldMap = mapping.fieldMap as Record<string, string>;
    return items.map((item) => {
      const out: Record<string, unknown> = {};
      Object.entries(fieldMap).forEach(([propKey, tagName]) => {
        // Suporta encadeamento simples "A>B>C" se quiser buscar níveis internos
        if (tagName.includes(">")) {
          const path = tagName.split(">").map((t) => t.trim());
          let current: Element | null = item;
          for (const p of path) {
            if (!current) break;
            current = current.getElementsByTagName(p)[0] ?? null;
          }
          out[propKey] = current?.textContent?.trim() ?? "";
        } else {
          out[propKey] = readTagText(item, tagName);
        }
      });
      return out as T;
    });
  } catch (error) {
    console.error("Erro ao processar XML:", error);
    return [];
  }
}

/**
 * Função genérica:
 * - Você passa o tipo <T> da resposta (interface), o dataServerName, filtro, contexto e o mapping do XML
 * - Ela retorna Promise<T[]>
 */
export async function lookupFluig<T>(opts: LookupOptions<T>): Promise<T[]> {
  const {
    dataServerName,
    filtro = "1=1",
    contexto = "",
    xml,
    responsePath = defaultResponsePath,
  } = opts;

  try {
    const response = await callFluigDataset(dataServerName, filtro, contexto);

    const xmlResponse = responsePath(response);
    if (!xmlResponse || typeof xmlResponse !== "string") {
      console.error(
        `Estrutura de resposta inválida (não encontrei o XML) para ${dataServerName}.`
      );
      return [];
    }

    return parseXmlToArray<T>(xmlResponse, xml);
  } catch (error) {
    console.error(`Erro no serviço lookupFluig para ${dataServerName}:`, error);
    throw error;
  }
}