"use client";

interface HeroSectionProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-slate-900 overflow-hidden text-white">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/30 to-indigo-600/20 rounded-full blur-3xl pointer-events-none animate-glow" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-medium">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-ping" />
              <span>Next-Gen Corporate Skilling Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Transform Your Workforce with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                Precision Executive Education
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Upskill technical and leadership teams in{" "}
              <strong className="text-white font-semibold">Generative AI, Data Science & Product Management</strong> with customized curriculums, hands-on sandboxes, and verified ROI dashboards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenModal("Enterprise Consultation")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Request Enterprise Demo</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <a href="#programs" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-slate-700 hover:border-slate-600 transition-all text-center">
                Explore Programs
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 max-w-xl mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">45+</div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">Corporate Clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">95%</div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">Completion Rate</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">3.5x</div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">Verified Upskill ROI</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 p-6 border border-slate-700/60 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                </div>
                <div className="text-xs text-slate-400 font-mono">accredian-enterprise-lms-v2.0</div>
              </div>

              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Enterprise Cohort Velocity</div>
                    <div className="text-lg font-bold text-white mt-0.5">GenAI & LLM Architecture</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                    Active Cohort
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300 font-medium">RAG Systems Capstone</span>
                    <span className="text-blue-400 font-bold">88% Milestone</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full w-[88%]" />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <span>42 Engineers Enrolled</span>
                    <span>12 Capstones Deployed</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-blue-950/40 border border-blue-800/40 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-xs">AI</div>
                    <div>
                      <div className="text-xs text-slate-400">Skill Track</div>
                      <div className="text-sm font-semibold text-white">LangChain & RAG</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-800/40 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold text-xs">DS</div>
                    <div>
                      <div className="text-xs text-slate-400">Analytics</div>
                      <div className="text-sm font-semibold text-white">Predictive ML</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenModal("Enterprise Consultation")}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold text-sm transition-colors flex items-center justify-center gap-2 border border-slate-700"
                >
                  <span>Request Custom Sandbox Access</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
