"use client";

import { useState } from "react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Accredian Enterprise transformed our senior engineering team's approach to Generative AI. Their customized RAG sandbox and mentor guidance enabled us to roll out our internal AI Copilot 2 months ahead of schedule.",
      author: "Vikram Malhotra",
      role: "VP of Engineering",
      company: "TechCorp Global",
      impact: "30% Reduction in Dev Cycle Time",
      cohort: "GenAI & LLM Architecture",
    },
    {
      quote:
        "The diagnostic skill gap assessment prior to program launch gave us complete visibility into where our analytics team needed upskilling. The 95% completion rate speaks for itself.",
      author: "Priya Sundaram",
      role: "Global Head of Learning & Development",
      company: "FinEdge Financial",
      impact: "96% Cohort Retention Rate",
      cohort: "Enterprise Data Science",
    },
    {
      quote:
        "Our product managers now speak the language of machine learning engineers. The AI Product Management program bridged a crucial gap between product vision and technical execution.",
      author: "Rajesh Kulkarni",
      role: "Chief Product Officer",
      company: "AstraHealth Solutions",
      impact: "4 New AI Features Launched",
      cohort: "AI Product Management",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-indigo-400">
            Client Success Stories
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trusted by Enterprise Leaders
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            Discover how top companies use Accredian Enterprise to scale technical capabilities.
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-950 border border-slate-800 p-8 sm:p-12 shadow-2xl relative">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
            <div>
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                {testimonials[activeIndex].cohort}
              </span>
              <div className="text-lg font-bold text-white mt-2">
                {testimonials[activeIndex].company}
              </div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 text-sm font-bold border border-emerald-500/20">
              Impact: {testimonials[activeIndex].impact}
            </div>
          </div>

          <blockquote className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed italic mb-8">
            &ldquo;{testimonials[activeIndex].quote}&rdquo;
          </blockquote>

          <div className="flex items-center justify-between pt-6 border-t border-slate-800">
            <div>
              <div className="text-base font-bold text-white">{testimonials[activeIndex].author}</div>
              <div className="text-sm text-slate-400">{testimonials[activeIndex].role}</div>
            </div>

            <div className="flex items-center space-x-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activeIndex === idx ? "bg-blue-500 w-8" : "bg-slate-700 hover:bg-slate-600"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
