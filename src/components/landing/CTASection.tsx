"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

export default function CTASection() {
  const setView = useAppStore((s) => s.setView);
  const setSelectedTemplate = useAppStore((s) => s.setSelectedTemplate);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl px-6 sm:px-12 py-14 sm:py-20 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.95), rgba(147,51,234,0.9), rgba(168,85,247,0.85))",
          }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute -top-20 -left-20 size-60 rounded-full bg-white/5" />
            <div className="absolute -bottom-20 -right-20 size-80 rounded-full bg-white/5" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] rounded-full bg-white/[0.03]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to Build Your Portfolio?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              No sign-up needed. Start building right now and see your portfolio
              come to life in minutes.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => {
                  setSelectedTemplate("minimal");
                  setView("builder");
                }}
                className="bg-white text-violet-700 hover:bg-white/90 h-12 px-8 text-base font-semibold"
              >
                Start Building Free
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const el = document.querySelector("#templates");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-transparent border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base"
              >
                Browse Templates
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/60">
              Free to try &middot; No credit card required &middot; Cancel
              anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
