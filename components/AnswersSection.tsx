"use client";

import { motion } from "framer-motion";
import { MessageSquare, CheckCircle2 } from "lucide-react";

const questions = [
  "Did this promotion create real incremental sales?",
  "What sales would have happened without the campaign?",
  "Which products gained new demand—and which simply stole sales from each other?",
  "Was the campaign actually profitable?",
  "Which promotion delivered the highest return?",
  "What should we run next?"
];

export default function AnswersSection() {
  return (
    <section id="features" className="py-20 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="text-sm text-primary">What PromoPilot Answers</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Commercial Leaders Don't Need More Dashboards.
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-semibold text-primary mb-12">
            They Need Answers.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questions.map((question, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start gap-4 p-6 bg-accent/30 border border-accent rounded-xl hover:border-primary/30 transition"
            >
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-gray-200">{question}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-lg text-gray-300 mt-12 max-w-3xl mx-auto"
        >
          Every answer is backed by <span className="text-primary font-semibold">explainable AI</span> and 
          <span className="text-primary font-semibold"> transparent analytics</span>.
        </motion.p>
      </div>
    </section>
  );
}
