"use client";

import { motion } from "framer-motion";
import { TrendingUp, BarChart3, DollarSign, GitBranch, Target, Sparkles, MessageCircle } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Incremental Sales Intelligence",
    description: "Measure the sales generated because of a promotion—not merely during it."
  },
  {
    icon: BarChart3,
    title: "Baseline Demand Estimation",
    description: "Understand what would have happened without the campaign to reveal true promotional impact."
  },
  {
    icon: DollarSign,
    title: "Promotion ROI Analytics",
    description: "Measure incremental revenue, profit, promotion cost, and marketing return in one place."
  },
  {
    icon: GitBranch,
    title: "Cannibalization Detection",
    description: "Discover when promotions shift sales between your own products instead of creating new demand."
  },
  {
    icon: Target,
    title: "Campaign Benchmarking",
    description: "Compare promotions across products, channels, regions, and time periods to identify top-performing strategies."
  },
  {
    icon: Sparkles,
    title: "Promotion Pattern Discovery",
    description: "Reveal which combinations of products, discount depths, timing, and channels consistently produce better outcomes."
  },
  {
    icon: MessageCircle,
    title: "AI Commercial Copilot",
    description: "Ask questions and receive explainable answers supported by data—not black-box predictions."
  }
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Everything Needed to <span className="text-primary">Optimize Promotions</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-6 bg-accent/30 border border-accent rounded-xl hover:border-primary/30 transition group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
