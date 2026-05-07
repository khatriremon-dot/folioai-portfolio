"use client";

import { motion } from "framer-motion";
import { Rocket, Palette, Sparkles, Zap, Globe, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Rocket,
    title: "Try Before You Sign Up",
    description:
      "Start building your portfolio instantly. No account needed until you're ready to publish.",
  },
  {
    icon: Palette,
    title: "Beautiful Templates",
    description:
      "Professional designs for every profession — developers, designers, writers, and more.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Content",
    description:
      "Let AI help craft your bio, project descriptions, and skill highlights effortlessly.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for speed with perfect Core Web Vitals. Your portfolio loads in milliseconds.",
  },
  {
    icon: Globe,
    title: "Custom Domain",
    description:
      "Connect your own domain in one click. Your portfolio, your brand, your web address.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description:
      "Looks perfect on every device — desktop, tablet, and mobile. No compromises.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Why{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              FolioAI
            </span>
            ?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build a professional portfolio, and nothing
            you don&apos;t.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="h-full border-gray-100 hover:border-primary/20 hover:shadow-md transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col gap-4">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <feature.icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
