"use client";

import { motion } from "framer-motion";
import { Edit, Eye, CreditCard, Rocket } from "lucide-react";

const steps = [
  {
    icon: Edit,
    step: "01",
    title: "Pick a Template",
    description:
      "Choose from professionally designed templates crafted for developers, designers, and creatives. Each template is fully customizable to match your personal brand.",
  },
  {
    icon: Eye,
    step: "02",
    title: "Edit & Preview",
    description:
      "Fill in your details, add projects, list your skills, and watch your portfolio come to life in real-time. No account needed — start editing immediately.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pay to Publish",
    description:
      "Happy with your portfolio? Sign up and subscribe to save your work, publish it to a live URL, and connect your custom domain. Starting at just $7/month.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Go Live",
    description:
      "Your portfolio is instantly deployed with blazing-fast performance. Share it with potential employers, clients, and collaborators worldwide.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            How It{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From zero to a live portfolio in four simple steps. No sign-up
            required to get started.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step) => (
            <motion.div key={step.step} variants={itemVariants} className="relative">
              {/* Connector line (not on last item or mobile) */}
              <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-[2px] bg-gradient-to-r from-primary/30 to-primary/10" />

              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mx-auto">
                    <step.icon className="size-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
