import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode } from "react";

export interface TabItem {
  title: string;
  value: string;
  content: ReactNode;
  icon?: ReactNode;
}

export interface CustomTabsProps {
  tabs: TabItem[];
  defaultValue?: string;
  className?: string;
}

export default function CustomTabs({ tabs, defaultValue, className }: CustomTabsProps) {
  const defaultTab = defaultValue || (tabs.length > 0 ? tabs[0].value : "");

  return (
    <div className={className}>
      <Tabs defaultValue={defaultTab}>
        <TabsList>
          {tabs.map(tab => (
            <TabsTrigger key={tab.value} value={tab.value}>
              <div className="flex items-center gap-2">
                {tab.icon && tab.icon}
                {tab.title}
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map(tab => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}