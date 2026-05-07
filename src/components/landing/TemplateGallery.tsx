"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { templates } from "@/lib/store";
import { useAppStore } from "@/lib/store";

export default function TemplateGallery() {
  const setSelectedTemplate = useAppStore((s) => s.setSelectedTemplate);
  const setView = useAppStore((s) => s.setView);

  const handleUseTemplate = (id: string) => {
    setSelectedTemplate(id);
    setView("builder");
  };

  return (
    <section id="templates" className="py-20 md:py-28 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Choose Your Template
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional templates designed for every profession. Pick one and
            make it yours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="group relative bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                {/* Thumbnail */}
                <div
                  className={`h-48 bg-gradient-to-br ${template.thumbnail} relative`}
                >
                  {/* Mini layout preview */}
                  <div className="absolute inset-4 flex items-center justify-center">
                    <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm p-3 w-full">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="size-6 rounded-full bg-gray-200" />
                        <div className="h-2 w-16 bg-gray-200 rounded" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-1.5 w-full bg-gray-100 rounded" />
                        <div className="h-1.5 w-3/4 bg-gray-100 rounded" />
                      </div>
                      {template.layout === "modern" && (
                        <div className="flex gap-1 mt-2">
                          <div className="h-1.5 w-10 bg-violet-200 rounded-full" />
                          <div className="h-1.5 w-8 bg-violet-200 rounded-full" />
                          <div className="h-1.5 w-12 bg-violet-200 rounded-full" />
                        </div>
                      )}
                      {template.layout === "creative" && (
                        <div className="mt-2 h-8 rounded bg-gradient-to-r from-amber-100 to-orange-100" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {template.name}
                      </h3>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {template.category}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleUseTemplate(template.id)}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      Use
                      <ArrowRight className="size-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
