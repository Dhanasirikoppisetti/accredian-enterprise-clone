"use client";

interface SolutionsSectionProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function SolutionsSection({ onOpenModal }: SolutionsSectionProps) {
  const solutions = [
    {
      id: "precision-learning",
      title: "Precision Learning Paths",
      subtitle: "Tailored directly to your enterprise tech stack",
      description: "No generic off-the-shelf courses. We analyze your tech architecture and tailor curriculums to match your exact languages, frameworks, and business goals.",
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      tag: "Custom Stack",
      gradient: "from-blue-500/10 to-indigo-500/10",
      borderColor: "hover:border-blue-500/50",
    },
    {
      id: "skill-gap-analysis",
      title: "Diagnostic Skill Gap Analysis",
      subtitle: "Benchmark team competencies prior to enrollment",
      description: "Identify key knowledge gaps across software engineering, data science, and product teams with automated diagnostic evaluations and cohort mapping.",
      icon: (
        <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      tag: "Pre-Assessment",
      gradient: "from-indigo-500/10 to-purple-500/10",
      borderColor: "hover:border-indigo-500/50",
    },
    {
      id: "enterprise-sandboxes",
      title: "Hands-on Project Sandboxes",
      subtitle: "Solve actual internal business problems",
      description: "Learners build capstone projects inside secure cloud sandbox environments using your anonymized datasets and API endpoints for immediate business utility.",
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      tag: "Real Capstones",
      gradient: "from-emerald-500/10 to-teal-500/10",
      borderColor: "hover:border-emerald-500/50",
    },
    {
      id: "roi-dashboards",
      title: "Executive ROI & Velocity Dashboards",
      subtitle: "Track learner progress & performance lift",
      description: "Provide L&D heads and HR leaders with real-time reporting on completion rates, skill mastery, attendance, and project evaluation scores.",
      icon: (
        <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      tag: "Live Analytics",
      gradient: "from-purple-500/10 to-pink-500/10",
      borderColor: "hover:border-purple-500/50",
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-blue-400">End-to-End Enterprise Capabilities</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Designed to Bridge Skill Gaps & Accelerate Business Outcomes</p>
          <p className="text-base sm:text-lg text-slate-400">Accredian Enterprise moves beyond passive video courses. We deliver immersive, outcome-driven learning solutions for your workforce.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((item) => (
            <div
              key={item.id}
              className={`p-8 rounded-2xl bg-gradient-to-br ${item.gradient} bg-slate-800/60 border border-slate-700/70 ${item.borderColor} transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">{item.tag}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{item.title}</h3>
                <h4 className="text-sm font-semibold text-blue-400/90 mb-4">{item.subtitle}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-700/50 flex items-center justify-between">
                <button
                  onClick={() => onOpenModal(`Solution Info: ${item.title}`)}
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group-hover:translate-x-1 transition-all"
                >
                  <span>Request Solution Brief</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
