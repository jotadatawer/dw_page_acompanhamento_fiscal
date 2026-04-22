import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Link, NavLink, useLocation } from "react-router-dom";
import pkgJson from "../../../package.json";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { layoutConfig } from "./layoutConfig";

const AppSidebar = () => {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  // Função melhorada para verificar se um item do menu está ativo
  const isMenuItemActive = (href: string) => {
    // Exata correspondência
    if (currentPath === href) return true;

    // Para rotas aninhadas, verifica se o caminho atual começa com o href do menu
    // Mas evita falsos positivos (ex: /meta não deve ativar /metas)
    if (href !== '/' && currentPath.startsWith(href)) {
      const nextChar = currentPath[href.length];
      return nextChar === '/' || nextChar === undefined;
    }

    return false;
  };

  return (
    <Sidebar collapsible="icon" className="animate-slide-in-right">
      {state === "expanded" && (
        <SidebarHeader>
          <div className="flex flex-col items-center px-2">
            <div className="flex justify-center mb-4">
              {layoutConfig.logo && (
                <Link to={layoutConfig.urlLogo}>
                <img
                  src={layoutConfig.logo}
                  className="w-32"
                  />
                  </Link>
              )}
            </div>
            <div className="animate-fade-in">
              <p className="text-xs text-muted-foreground">{layoutConfig.title}</p>
            </div>
          </div>
        </SidebarHeader>
      )}

      <SidebarContent>
        {layoutConfig.menuGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items
                  .filter((item) => !item.hideMenu)
                  .map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isMenuItemActive(item.href)}
                        className={cn(
                          "transition-all duration-200 hover-scale",
                          isMenuItemActive(item.href)
                            ? "!bg-primary !text-primary-foreground hover:!bg-primary/90"
                            : "text-muted-foreground hover:text-primary-foreground hover:bg-primary"
                        )}
                      >
                        <NavLink to={item.href}>
                          {state === "expanded" ? (
                            <>
                              {item.icon && <item.icon className="w-4 h-4" />}
                            </>
                          ) : (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div>
                                  {item.icon && <item.icon className="w-4 h-4" />}
                                </div>
                              </TooltipTrigger>
                              <TooltipContent side="right">
                                {item.title}
                              </TooltipContent>
                            </Tooltip>
                          )}
                          {state === "expanded" && (
                            <span className="animate-fade-in">
                              {item.title}
                            </span>
                          )}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 py-2 flex justify-center">
          {state === "expanded" && (
            <div className="text-xs text-muted-foreground animate-fade-in">
              <p>Versão: {pkgJson.version}</p>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
