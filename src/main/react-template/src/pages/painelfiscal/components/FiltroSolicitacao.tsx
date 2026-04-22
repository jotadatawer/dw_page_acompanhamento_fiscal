import { FormField } from "@/components/common";
import { useSolicitacoesFiscaisStore } from "../store/SolicitacoesFiscaisStore";

export default function FiltroFiscal() {
  const filtro = useSolicitacoesFiscaisStore((s) => s.filtro);
  const setFiltro = useSolicitacoesFiscaisStore((s) => s.setFiltro);

  return (
    <>
      <div className="flex items-center">
        <FormField
          id="tipo-tipoSolicitacao"
          label="Tipo"
          type="select"
          options={[
            { value: "entrada_de_nota_fiscal", label: "Entrada NF" },
            { value: "entrada_de_nota_fiscal_material_xml", label: "Entrada NF XML" },
          ]}
          value={typeof filtro === "string" ? filtro : filtro?.tipoProcesso ?? "entrada_de_nota_fiscal_material_xml"}
          onChange={(value) => setFiltro({ ...filtro, tipoProcesso: value })}
          className="w-full md:w-40"
        />
      </div>
      <div className="flex items-center">
        <FormField id="datainicial-filtronfe" label="Data Inicial" type="date" value={typeof filtro === "string" ? filtro : filtro?.datainicial ?? ""} onChange={(value) => setFiltro({ ...filtro, datainicial: value })} className="w-full md:w-56" />
      </div>

      <div className="flex items-center">
        <FormField id="datafinal-filtronfe" label="Data Final" type="date" value={typeof filtro === "string" ? filtro : filtro?.datafinal ?? ""} onChange={(value) => setFiltro({ ...filtro, datafinal: value })} className="w-full md:w-56" />
      </div>

      <div className="flex items-center">
        <FormField
          id="tipo-filtronfe"
          label="Situação"
          type="select"
          options={[
            { value: "OPEN", label: "Em Andamento" },
            { value: "FINALIZED", label: "Finalizado" },
            { value: "ALL", label: "Todos" },
          ]}
          value={typeof filtro === "string" ? filtro : filtro?.tipo ?? "OPEN"}
          onChange={(value) => setFiltro({ ...filtro, tipo: value })}
          className="w-full md:w-40"
        />
      </div>
      
    </>
  );
}
