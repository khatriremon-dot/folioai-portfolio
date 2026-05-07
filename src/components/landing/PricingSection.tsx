"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Perfect for getting started",
    popular: false,
    features: [
      "Full visual editor",
      "3 beautiful templates",
      "Live preview",
      "Shareable preview link",
      "Basic customization",
    ],
    cta: "Start Free",
    ctaVariant: "outline" as const,
    action: "builder" as const,
  },
  {
    name: "Starter",
    price: "$7",
    period: "/mo",
    description: "$60 billed annually",
    popular: true,
    features: [
      "Everything in Free",
      "Publish your portfolio",
      "Custom domain",
      "15 premium templates",
      "Analytics dashboard",
      "Remove FolioAI badge",
    ],
    cta: "Get Started",
    ctaVariant: "default" as const,
    action: "paywall" as const,
  },
  {
    name: "Pro",
    price: "$15",
    period: "/mo",
    description: "$120 billed annually",
    popular: false,
    features: [
      "Everything in Starter",
      "AI content writer",
      "Blog section",
      "Custom CSS & code",
      "Priority support",
      "Advanced SEO tools",
    ],
    cta: "Go Pro",
    ctaVariant: "outline" as const,
    action: "builder" as const,
  },
];

export default function PricingSection() {
  const setView = useAppStore((s) => s.setView);
  const setShowPaywall = useAppStore((s) => s.setShowPaywall);
  const setSelectedTemplate = useAppStore((s) => s.setSelectedTemplate);

  const handleCta = (action: string) => {
    if (action === "paywall") {
      setShowPaywall(true);
      setSelectedTemplate("minimal");
      setView("builder");
    } else {
      setSelectedTemplate("minimal");
      setView("builder");
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Start for free. Upgrade only when you&apos;re ready to share your
            portfolio with the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl border p-6 lg:p-8 flex flex-col ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/10 scale-[1.02] bg-white"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
              } transition-all duration-300`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.ctaVariant}
                onClick={() => handleCta(plan.action)}
                className={`w-full h-11 ${
                  plan.ctaVariant === "default"
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : ""
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
