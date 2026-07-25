"use client";

import { useState } from "react";

interface RoiMetricsProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function RoiMetrics({ onOpenModal }: RoiMetricsProps) {
  const [teamCount, setTeamCount] = useState<number>(25);

  const estimatedSavings = Math.round(teamCount * 18500);
  const hoursSavedPerYear = Math.round(teamCount * 140);

  return (
    <section id="roi-metrics" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-emerald-400">
            Measurable Business Impact
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Proven ROI & Performance Acceleration
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            Upskilling existing talent is 4x more cost-effective than external hiring. See the immediate financial and productivity gains.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center space-y-2 hover:border-emerald-500/40 transition-colors">
            <div className="text-4xl sm:text-5xl font-black text-emerald-400">95%</div>
            <div className="text-base font-bold text-white">Course Completion</div>
            <div className="text-xs text-slate-400">vs 15% Industry Average for MOOCs</div>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <div className="text-4xl sm:text-5xl font-black text-blue-400">3.5x</div>
            <div className="text-base font-bold text-white">Return on Investment</div>
            <div className="text-xs text-slate-400">Measured via project delivery speed</div>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center space-y-2 hover:border-indigo-500/40 transition-colors">
            <div className="text-4xl sm:text-5xl font-black text-indigo-400">15,000+</div>
            <div className="text-base font-bold text-white">Learners Upskilled</div>
            <div className="text-xs text-slate-400">Across IT, Finance & Retail sectors</div>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center space-y-2 hover:border-purple-500/40 transition-colors">
            <div className="text-4xl sm:text-5xl font-black text-purple-400">40%</div>
            <div className="text-base font-bold text-white">Hiring Cost Reduction</div>
            <div className="text-xs text-slate-400">By internal promotion & skill shift</div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-blue-900/30 via-indigo-900/30 to-purple-900/30 p-8 sm:p-12 border border-slate-800 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                Interactive Enterprise ROI Calculator
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Estimate Your Team&apos;s Upskilling ROI
              </h3>
              <p className="text-slate-300 text-sm">
                Adjust the team size slider below to calculate your estimated annual productivity savings and engineering hours unlocked.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300">Team Size to Upskill:</span>
                  <span className="text-blue-400 font-extrabold text-lg">{teamCount} Professionals</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={teamCount}
                  onChange={(e) => setTeamCount(Number(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>5 Members</span>
                  <span>50 Members</span>
                  <span>200+ Members</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400 font-medium">Estimated Annual Cost Savings</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">
                    ${estimatedSavings.toLocaleString("en-US")}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-xs text-slate-400 font-medium">Engineering Hours Unlocked</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 mt-1">
                    {hoursSavedPerYear.toLocaleString("en-US")} hrs/yr
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenModal(`ROI Consultation for ${teamCount} members`)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 transition-all text-center"
                >
                  Get Custom ROI Assessment Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
