import { withLoading } from "@/components/common/store/global-loading";
import { toast } from "sonner";
import { useNotasStore } from "../store/useNotasStore";
import { getprocess } from "@/api/fluig/fluigProcess";
import { runSqlFluigGenerico } from "@/api/services/runSqlFluig";
import { consultaSqlEntradaXML } from "./data/useSqlGridPainelEntradaXML";

export default function useGetDadosNFE() {
  const filtro = useNotasStore((s) => s.filtro);
  const setItems = useNotasStore((s) => s.setItems);

  const getnfedata = () => {
    withLoading(async () => {
      try {
        const chaveacesso = (filtro.chaveacesso ?? "").trim() || "";
        const sql = consultaSqlEntradaXML(filtro.datainicial, filtro.datafinal, chaveacesso);
        const dados = (await runSqlFluigGenerico(sql)) as unknown as any;
        const values = (dados?.values ?? dados?.content?.values ?? []) as any[];

        if (!values || values.length === 0) {
          setItems([]);
          throw new Error("Nenhum documento encontrado.");
        }

        if (values[0]?.ERRO) {
          setItems([]);
          throw new Error(values[0].ERRO || "Erro desconhecido ao executar consultaSqlEntradaXML.");
        }

        setItems(values);
        toast.success("busca realizada!");
        filterFluigNfe(
          values.map((item) => {
            return item.CHAVE_ACESSO;
          })
        );
      } catch (e: any) {
        setItems([]);
        toast.error("Erro ao realizar busca: " + (e?.message || e));
      }
    }, "buscando registros...");
  };

  const filterFluigNfe = async (chaveacessolist: string[]) => {
    var params = new URLSearchParams({});

    params.append("processId", "entrada_de_nota_fiscal");
    params.append("status", "OPEN");
    params.append("status", "FINALIZED");

    /* var formFields = chaveacessolist.map((item) => {
      return "TMOV_T_CHAVEACESSONFE:" + encodeURI(item);
    });*/

    var formFields = ["TMOV_T_CHAVEACESSONFE:" + encodeURI(formatarChaveNFe(chaveacessolist[0]))];

    formFields.forEach(function (ff) {
      params.append("formFields", ff);
    });

    const data = await getprocess(params.toString());
    console.log(data);
  };

  return { getnfedata };
}

function formatarChaveNFe(valor) {
  const s = String(valor).replace(/\D/g, "").slice(0, 44);
  return (s.match(/.{1,4}/g) || []).join(" ");
}
