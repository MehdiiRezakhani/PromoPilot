"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

export default function DemoSection() {
  return (
    <section id="demo" className="py-20 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            See <span className="text-primary">PromoPilot</span> in Action
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience how AI analyzes historical promotions, measures real campaign performance, 
            identifies hidden opportunities, and recommends your next best commercial action.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition flex items-center justify-center gap-2 text-lg">
              Try Interactive Demo
              <ArrowRight className="w-5 h-5" />
            </button>
            <a href="mailto:mehdiirezakhani@gmail.com" className="px-8 py-4 bg-transparent border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition text-lg">
              Book a Personalized Demo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
