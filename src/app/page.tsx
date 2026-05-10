"use client";

import { useAppStore } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import TemplateGallery from "@/components/landing/TemplateGallery";
import Testimonials from "@/components/landing/Testimonials";
import PricingSection from "@/components/landing/PricingSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import BuilderHeader from "@/components/builder/BuilderHeader";
import TemplateSelector from "@/components/builder/TemplateSelector";
import EditorPanel from "@/components/builder/EditorPanel";
import PreviewPanel from "@/components/builder/PreviewPanel";
import PaywallModal from "@/components/builder/PaywallModal";
import PortfolioPreview from "@/components/preview/PortfolioPreview";

export default function Home() {
  const { view } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AnimatePresence mode="wait">
        {view === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen flex flex-col"
          >
            <Navbar />
            <main className="flex-1">
              <Hero />
              <HowItWorks />
              <Features />
              <TemplateGallery />
              <Testimonials />
              <PricingSection />
              <CTASection />
            </main>
            <Footer />
          </motion.div>
        )}

        {view === "builder" && (
          <motion.div
            key="builder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-screen flex flex-col"
          >
            <BuilderHeader />
            <TemplateSelector />
            <div className="flex-1 flex overflow-hidden">
              <EditorPanel />
              <PreviewPanel />
            </div>
            <PaywallModal />
          </motion.div>
        )}

        {view === "preview" && (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PortfolioPreview />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
