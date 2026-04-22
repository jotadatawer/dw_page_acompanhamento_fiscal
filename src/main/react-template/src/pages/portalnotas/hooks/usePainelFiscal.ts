import { WCMAPI } from "@/api/apiConfig";
import fluigApi from "@/api/axios/fluigApi";
import { withLoading } from "@/components/common/store/global-loading";

export default function usePainelFiscal() {
  const searchnf = (tipo: string, chaveacesso: string) => {
    withLoading(async () => {
      const resultado = await fluigApi.request({
        url: WCMAPI.apiInvoke,
        method: "POST",
        data: JSON.stringify({ serviceCode: "APIArquivei", tenantCode: "1", endpoint: `/v1/${tipo.toLocaleLowerCase()}/da${tipo.toLocaleLowerCase()}/?access_key=${chaveacesso}`, method: "GET" }),
      });

      if (resultado && resultado.data && resultado.data.access_key) {
        const byteCharacters = atob(resultado.data.encoded_pdf);
        const byteArrays = [];

        for (let offset = 0; offset < byteCharacters.length; offset += 512) {
          const slice = byteCharacters.slice(offset, offset + 512);

          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }

          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }

        const blob = new Blob(byteArrays, { type: "application/octet-stream" });
        const blobPdf = new Blob(byteArrays, { type: "application/pdf" });

        const blobUrl = URL.createObjectURL(blobPdf);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.target = "_blank"; // Abrir em nova aba
        link.rel = "noopener noreferrer";
        link.click();

        // Limpe a URL temporária após o uso
        URL.revokeObjectURL(blobUrl);
      }
      console.log(resultado);
    }, "buscando pdf...");
  };

  const decodeBase64 = (value?: string) => {
    if (!value) return "";
    try {
      // atob funciona no browser; se estiver em ambiente diferente, ajustar aqui
      return atob(value);
    } catch {
      return "";
    }
  };
  const getMinVencimentoFromXmlBase64 = (base64?: string, fallback?: string) => {
    if (!base64) return fallback;

    const xmlString = decodeBase64(base64);
    if (!xmlString) return fallback;

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xmlString, "application/xml");

      const dupNodes = Array.from(doc.getElementsByTagName("dup"));
      if (dupNodes.length === 0) return fallback;

      let minDateStr: string | undefined;
      let minTime = Number.POSITIVE_INFINITY;

      for (const dup of dupNodes) {
        const dVencEl = dup.getElementsByTagName("dVenc")[0];
        const text = dVencEl?.textContent?.trim();
        if (!text) continue;

       
        const time = new Date(text).getTime();
        if (!Number.isNaN(time) && time < minTime) {
          minTime = time;
          minDateStr = text;
        }
      }

      return (minDateStr ?? fallback) + "T00:00:00";
    } catch {
      return fallback;
    }
  };

  return { searchnf, getMinVencimentoFromXmlBase64 };
}
