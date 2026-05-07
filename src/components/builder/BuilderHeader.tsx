"use client";

import { ArrowLeft, Eye, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore, templates } from "@/lib/store";

export default function BuilderHeader() {
  const setView = useAppStore((s) => s.setView);
  const portfolioData = useAppStore((s) => s.portfolioData);
  const setShowPaywall = useAppStore((s) => s.setShowPaywall);

  const currentTemplate = templates.find(
    (t) => t.id === portfolioData.templateId
  );

  return (
    <header className="h-14 border-b bg-white flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setView("landing")}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 mr-1" />
          Back
        </Button>
        <div className="hidden sm:flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-[10px] font-bold">
            F
          </span>
          <span className="font-semibold text-sm text-foreground">FolioAI</span>
        </div>
        <span className="hidden sm:inline text-xs text-muted-foreground border-l pl-3 ml-1">
          {currentTemplate?.name || "Minimal Clean"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setView("preview")}
          className="hidden sm:inline-flex"
        >
          <Eye className="size-4 mr-1.5" />
          Preview
        </Button>
        <Button
          size="sm"
          onClick={() => setShowPaywall(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Upload className="size-4 mr-1.5" />
          Publish
        </Button>
      </div>
    </header>
  );
}
