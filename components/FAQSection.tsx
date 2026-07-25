"use client";

import { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is the minimum team size required for Accredian Enterprise training?",
      answer:
        "We cater to enterprise cohorts starting from 10 professionals up to enterprise-wide deployments of 500+ employees. Customized cohort pricing and bulk licensing options are available.",
    },
    {
      question: "Can the curriculum be tailored to our company's internal tech stack?",
      answer:
        "Yes, absolutely. Prior to cohort launch, our curriculum engineers conduct a tech stack audit and skill gap assessment to adapt code examples, frameworks, and capstone projects to your environment.",
    },
    {
      question: "How do employees earn academic partner certifications?",
      answer:
        "Learners complete mandatory live sessions, hands-on lab assignments, and a final capstone project. Upon passing evaluation criteria, co-branded digital certificates from partners like IITs/IIMs are issued.",
    },
    {
      question: "Is our proprietary data safe in project sandboxes?",
      answer:
        "Yes. We support isolated single-tenant cloud sandboxes with strict SOC 2 Type II compliance, encryption in transit and at rest, and optional synthetic dataset generation.",
    },
    {
      question: "What reporting tools do L&D and HR leaders receive?",
      answer:
        "Enterprise admins get access to our real-time Executive Dashboard, tracking attendance, quiz benchmarks, project submission velocity, and individual learner progress exportable to CSV/PDF.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-blue-400">
            Frequently Asked Questions
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything You Need to Know
          </p>
          <p className="text-slate-400 text-base">
            Common questions regarding Accredian Enterprise programs, security, and rollout.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-2xl"
                >
                  <span className="text-lg font-bold text-white hover:text-blue-300 transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? "rotate-180 bg-blue-600/20 text-blue-400" : "text-slate-400"
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-6 pb-6 pt-2 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
