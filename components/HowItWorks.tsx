"use client";

import { motion } from "framer-motion";
import { Database, LineChart, Lightbulb } from "lucide-react";

const steps = [
  {
    icon: Database,
    title: "Connect Your Commercial Data",
    description: "Integrate ERP, POS, pricing, inventory, and promotion data in minutes. PromoPilot automatically organizes your commercial history into a unified AI workspace."
  },
  {
    icon: LineChart,
    title: "Measure Real Promotion Impact",
    description: "Our AI estimates baseline demand, isolates promotional impact from seasonality and market trends, evaluates incremental sales, measures profitability, and detects hidden product interactions."
  },
  {
    icon: Lightbulb,
    title: "Optimize Future Promotions",
    description: "PromoPilot doesn't stop at analysis. It recommends better discount strategies, identifies winning campaign patterns, and helps your team allocate marketing budgets with confidence."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col md:flex-row items-start gap-6 p-8 bg-accent/30 border border-accent rounded-2xl hover:border-primary/30 transition"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-primary font-bold text-2xl">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-2xl font-display font-bold">{step.title}</h3>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
