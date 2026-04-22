import { FormField } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { useNotasStore } from "../store/useNotasStore";

export default function FiltroNfe() {
  const filtro = useNotasStore((s) => s.filtro);
  const setFiltro = useNotasStore((s) => s.setFiltro);

  return (
    <>
      <div className="flex items-center">
        <FormField id="datainicial-filtronfe" label="Data Inicial" type="date" value={typeof filtro === "string" ? filtro : filtro?.datainicial ?? ""} onChange={(value) => setFiltro({ ...filtro, datainicial: value })} className="w-full md:w-56" />
      </div>

      <div className="flex items-center">
        <FormField id="datafinal-filtronfe" label="Data Final" type="date" value={typeof filtro === "string" ? filtro : filtro?.datafinal ?? ""} onChange={(value) => setFiltro({ ...filtro, datafinal: value })} className="w-full md:w-56" />
      </div>

      <div className="flex items-center">
        <FormField id="tipo-filtronfe" label="Tipo" type="select" options={[{ value: "NFE", label: "NFE" }]} value={typeof filtro === "string" ? filtro : filtro?.tipo ?? "NFE"} onChange={(value) => setFiltro({ ...filtro, tipo: value })} className="w-full md:w-50" />
      </div>

      <div className="flex items-center">
        <FormField id="chaveacesso-filtronfe" label="Chave de Acesso" type="text" value={typeof filtro === "string" ? filtro : filtro?.chaveacesso ?? ""} onChange={(value) => setFiltro({ ...filtro, chaveacesso: value })} className="w-full md:w-80" />
      </div>
    </>
  );
}
