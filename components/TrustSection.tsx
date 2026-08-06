"use client";

import { motion } from "framer-motion";
import { TrendingUp, Brain, Target } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-20 px-6 bg-secondary/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Trusted by Data. <span className="text-primary">Designed for Decisions.</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Traditional BI platforms tell you <span className="font-semibold">what happened.</span>
            <br />
            PromoPilot explains <span className="text-primary font-semibold">why it happened</span>, 
            <span className="text-primary font-semibold"> what it actually generated</span>, 
            and <span className="text-primary font-semibold"> what you should do next.</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: TrendingUp, text: "No spreadsheets." },
            { icon: Brain, text: "No manual analysis." },
            { icon: Target, text: "Just reliable commercial intelligence." }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xl font-semibold text-white">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
