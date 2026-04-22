import { withLoading } from "@/components/common/store/global-loading";
import { toast } from "sonner";
import { useSolicitacoesFiscaisStore } from "../store/SolicitacoesFiscaisStore";
import { useSolicitacoesFiscaisOptionsHook } from "./data/useSolicitacoesFiscaisData";

// useSolicitacoesFiscais.ts
export default function useSolicitacoesFiscais() {
  const setItems = useSolicitacoesFiscaisStore((s) => s.setItems);
  const { localSolicitacoesFiscaisRefetch } = useSolicitacoesFiscaisOptionsHook();

  const getdata = () => {
    withLoading(async () => {
      try {
        const { data: rows } = await localSolicitacoesFiscaisRefetch();
        // rows aqui já é FiscalGrid[] por causa do select
        
        setItems(rows ?? []);
        console.log(rows);
      } catch (e) {
        console.error(e);
        toast.error("Erro ao realizar pesquisa: " + e);
      }
    }, "Carregando informações");
  };

  return { getdata };
}
