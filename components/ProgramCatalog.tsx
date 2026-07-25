"use client";

import { useState, useEffect } from "react";
import { ProgramItem } from "@/app/api/programs/route";

interface ProgramCatalogProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function ProgramCatalog({ onOpenModal }: ProgramCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchPrograms() {
      setLoading(true);
      try {
        const url = activeCategory === "all" ? "/api/programs" : `/api/programs?category=${activeCategory}`;
        const res = await fetch(url);
        const data = await res.json();
        setPrograms(data.programs || []);
      } catch (err) {
        console.error("Failed to load programs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPrograms();
  }, [activeCategory]);

  const categories = [
    { id: "all", label: "All Enterprise Programs" },
    { id: "genai", label: "Generative AI & LLMs" },
    { id: "datascience", label: "Data Science & Analytics" },
    { id: "product", label: "AI Product Management" },
    { id: "leadership", label: "Executive Leadership" },
  ];

  return (
    <section id="programs" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <h2 className="text-xs uppercase font-bold tracking-widest text-indigo-400">
            Enterprise Curriculums
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            High-Impact Executive Programs
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            Co-crafted with industry leaders and academic pioneers to equip your employees with future-ready skills.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-8 flex flex-col justify-between hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-900/10 group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                      {program.format}
                    </span>
                    {program.universityPartner && (
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold border border-amber-500/20">
                        {program.universityPartner}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                    {program.subtitle}
                  </p>

                  <div className="grid grid-cols-2 gap-4 py-4 px-4 rounded-xl bg-slate-950 border border-slate-800 mb-6">
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Duration</div>
                      <div className="text-sm font-semibold text-white mt-0.5">{program.duration}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Target Audience</div>
                      <div className="text-sm font-semibold text-white mt-0.5 truncate">{program.targetAudience}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                      Core Competencies Covered:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {program.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 mb-8">
                    <div className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                      Program Highlights:
                    </div>
                    {program.keyHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                        <svg className="w-4 h-4 text-emerald-400 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={() => onOpenModal(`Syllabus Request: ${program.title}`)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-sm font-semibold border border-slate-700 transition-colors"
                  >
                    Request Brochure
                  </button>
                  <button
                    onClick={() => onOpenModal(program.title)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Enroll Enterprise Team</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
