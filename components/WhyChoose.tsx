"use client";

import { motion } from "framer-motion";
import { Brain, Users, Plug, Zap, CheckCircle } from "lucide-react";

const reasons = [
  {
    icon: Brain,
    title: "Explainable AI",
    description: "Every recommendation includes the business reasoning behind it."
  },
  {
    icon: Users,
    title: "Built for Commercial Teams",
    description: "Designed for Revenue Growth, Trade Marketing, Sales, and Commercial Excellence teams not data scientists."
  },
  {
    icon: Plug,
    title: "Works With Existing Systems",
    description: "Connect your existing ERP, POS, CRM, and sales platforms without replacing your current BI stack."
  },
  {
    icon: Zap,
    title: "Decisions, Not Dashboards",
    description: "PromoPilot transforms commercial data into recommendations your team can act on immediately."
  }
];

const benefits = [
  "Understand the true impact of every campaign",
  "Optimize promotional investment",
  "Reduce wasted trade spend",
  "Increase marketing ROI",
  "Discover profitable campaign strategies",
  "Make faster, data-driven commercial decisions"
];

export default function WhyChoose() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Why Teams Choose <span className="text-primary">PromoPilot</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 bg-accent/30 border border-accent rounded-2xl hover:border-primary/30 transition"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">{reason.title}</h3>
              <p className="text-lg text-gray-400 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-primary/10 via-accent/30 to-accent/30 border border-primary/20 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold text-center mb-8">
            Make Every Promotion <span className="text-primary">More Profitable</span>
          </h3>
          <p className="text-center text-gray-300 text-lg mb-8">With PromoPilot, teams can:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-gray-200">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
