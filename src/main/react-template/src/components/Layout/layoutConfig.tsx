import { CodeXml, Home, Mail, ShoppingBag, Workflow } from "lucide-react";
import { UnderConstruction } from "../common";
import rotas from "@/pages/rotas";
import PortalNotas from "@/pages/portalnotas";
import PainelFiscal from "@/pages/painelfiscal";
import NfeDashboard from "@/pages/dashboard";

export interface MenuItemType {
  title: string;
  href: string;
  icon?: React.ComponentType<any>;
  componente: React.ComponentType | string;
  hideMenu?: boolean;
}

export interface MenuGroupType {
  label: string;
  items: MenuItemType[];
}

export type MenuGroupListType = MenuGroupType[];

export interface LayoutConfigType {
  title: string;
  logo?: string;
  urlLogo?: string;
  favIcon: string;
  basename: string;
  menuGroups: MenuGroupListType;
}

export const layoutConfig: LayoutConfigType = {
  title: "Painel Fiscal",
  urlLogo: "https://fluig.jotanunes.com",
  logo: "https://fluig.jotanunes.com/portal/api/servlet/image/1/custom/logo_image.png",
  favIcon: "https://fluig.jotanunes.com/portal/api/servlet/image/1/custom/logo_image.png",
  basename: "/portal/p/1/dw_page_acompanhamento_fiscal",
  menuGroups: [
    {
      label: "",
      items: [
        {
          title: "Home",
          href: "/",
          icon: Home,
          componente: NfeDashboard,
        },
      ],
    },
    {
      label: "Fiscal",
      items: [
        {
          title: "Painel Entrada de XML",
          href: rotas.notasfiscais,
          icon: CodeXml,
          componente: PortalNotas,
        },
      ],
    },
    {
      label: "Movimentações",
      items: [
        {
          title: "Acompanhamento Fiscal",
          href: rotas.movimentacaofiscal,
          icon: Workflow,
          componente: PainelFiscal,
        },
      ],
    },
  ],
};
