"use client";

import { useAppStore, templates } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function TemplateSelector() {
  const portfolioData = useAppStore((s) => s.portfolioData);
  const updatePortfolioData = useAppStore((s) => s.updatePortfolioData);
  const setSelectedTemplate = useAppStore((s) => s.setSelectedTemplate);

  const handleSelect = (id: string) => {
    setSelectedTemplate(id);
  };

  return (
    <div className="flex gap-2 p-3 border-b overflow-x-auto">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => handleSelect(template.id)}
          className={cn(
            "flex-shrink-0 w-20 h-14 rounded-lg border-2 overflow-hidden transition-all duration-200",
            portfolioData.templateId === template.id
              ? "border-primary shadow-sm ring-2 ring-primary/20"
              : "border-transparent hover:border-gray-200"
          )}
          title={template.name}
        >
          <div
            className={`w-full h-full bg-gradient-to-br ${template.thumbnail}`}
          />
        </button>
      ))}
    </div>
  );
}
