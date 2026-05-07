"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

function MockupCard({
  className,
  delay,
  children,
}: {
  className?: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={`rounded-xl border bg-white shadow-lg overflow-hidden ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 border-b">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-yellow-400" />
        <span className="size-2.5 rounded-full bg-green-400" />
      </div>
      <div className="p-4">{children}</div>
    </motion.div>
  );
}

export default function Hero() {
  const setView = useAppStore((s) => s.setView);
  const setSelectedTemplate = useAppStore((s) => s.setSelectedTemplate);

  const handleSeeExamples = () => {
    const el = document.querySelector("#templates");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50/80 via-white to-purple-50/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.08),transparent_70%)]" />

      {/* Decorative shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 size-80 rounded-full border border-violet-200/40"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-32 -left-32 size-96 rounded-full border border-purple-200/30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-medium text-primary mb-6"
            >
              <Sparkles className="size-4" />
              No sign-up required
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]"
            >
              Create Your{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Portfolio
              </span>{" "}
              in Minutes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0"
            >
              No sign-up required. Build, preview, and share your portfolio
              instantly. Pay only when you&apos;re ready to publish.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                onClick={() => {
                  setSelectedTemplate("minimal");
                  setView("builder");
                }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8 text-base"
              >
                Start Building
                <ArrowRight className="size-4 ml-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSeeExamples}
                className="h-12 px-8 text-base"
              >
                See Examples
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500" />
                Free to try
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500" />
                No credit card
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500" />
                Instant preview
              </div>
            </motion.div>
          </div>

          {/* Right: Mockup Cards */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Main card */}
              <MockupCard className="w-full max-w-md ml-auto" delay={0.4}>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-500" />
                    <div>
                      <div className="h-3 w-24 bg-gray-200 rounded" />
                      <div className="h-2 w-16 bg-gray-100 rounded mt-1.5" />
                    </div>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded" />
                  <div className="h-2 w-3/4 bg-gray-100 rounded" />
                  <div className="flex gap-1.5 mt-3">
                    {["React", "TypeScript", "Node.js"].map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-violet-100 text-violet-700 text-[10px] rounded-full font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-16 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 border"
                      />
                    ))}
                  </div>
                </div>
              </MockupCard>

              {/* Floating card top-left */}
              <MockupCard
                className="absolute -top-4 -left-4 w-48 shadow-xl"
                delay={0.6}
              >
                <div className="space-y-2">
                  <div className="h-2 w-20 bg-gray-200 rounded" />
                  <div className="h-2 w-full bg-gray-100 rounded" />
                  <div className="h-2 w-2/3 bg-gray-100 rounded" />
                  <div className="flex gap-1 mt-2">
                    <span className="h-4 w-12 bg-amber-100 rounded-full" />
                    <span className="h-4 w-10 bg-emerald-100 rounded-full" />
                  </div>
                </div>
              </MockupCard>

              {/* Floating card bottom-left */}
              <MockupCard
                className="absolute -bottom-4 -left-2 w-40 shadow-xl"
                delay={0.8}
              >
                <div className="space-y-2">
                  <div className="h-2 w-16 bg-gray-200 rounded" />
                  <div className="flex items-center gap-2 mt-2">
                    <div className="size-3 rounded-full bg-violet-300" />
                    <div className="h-1.5 w-12 bg-gray-100 rounded" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-violet-300" />
                    <div className="h-1.5 w-10 bg-gray-100 rounded" />
                  </div>
                </div>
              </MockupCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
