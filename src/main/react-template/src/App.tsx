import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/use-theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import { layoutConfig } from "./components/Layout/layoutConfig";
import { Toaster } from "./components/ui/sonner";
import Index from "./pages/Index";
import NotFound from "./components/common/NotFound";
import { GlobalLoading } from "./components/GlobalLoading";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = layoutConfig.favIcon;
    document.head.appendChild(link);
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="app-theme">
        <TooltipProvider>
          <BrowserRouter basename={layoutConfig.basename}>
            <Routes>
              {/* Rotas geradas dinamicamente a partir da configuração de navegação */}
              {layoutConfig.menuGroups.map((group) =>
                group.items.map((item) => {
                  const Component = item.componente;

                  return (
                    <Route
                      key={item.href}
                      path={item.href}
                      element={
                        <Layout>
                          <Component />
                        </Layout>
                      }
                    />
                  );
                }),
              )}
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
          <GlobalLoading></GlobalLoading>
          <Toaster
            theme="system"
            richColors
            closeButton
            duration={50000}
            expand
            position={"top-center"}
            toastOptions={{
              classNames: {
                toast: "mx-auto !max-w-none w-[95vw] sm:w-[40vw] rounded-2xl border bg-background shadow-lg",
                title: "text-foreground font-medium",
                description: "text-muted-foreground",
                actionButton: "rounded-xl",
                cancelButton: "rounded-xl border",
              },
            }}
          />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
