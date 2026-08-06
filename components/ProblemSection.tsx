"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Millions Are Spent on Promotions.
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-semibold text-primary mb-8">
            Very Few Companies Know Which Ones Truly Paid Off.
          </h3>

          <div className="text-left bg-accent/30 border border-accent rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Every campaign changes sales—but not every sales increase creates business value.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Without understanding what would have happened anyway, commercial teams risk 
              <span className="text-red-400 font-semibold"> rewarding the wrong campaigns</span>, 
              <span className="text-red-400 font-semibold"> repeating ineffective discounts</span>, and 
              <span className="text-red-400 font-semibold"> investing budget where it delivers the lowest return</span>.
            </p>
            <p className="text-xl font-semibold text-primary">
              PromoPilot replaces assumptions with evidence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
