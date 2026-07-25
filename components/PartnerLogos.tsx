"use client";

export default function PartnerLogos() {
  const partners = [
    { name: "IIT Guwahati", tag: "Academic Partner", logoText: "IIT GUWAHATI" },
    { name: "IIM Kozhikode", tag: "Executive Education", logoText: "IIM KOZHIKODE" },
    { name: "XLRI Jamshedpur", tag: "Management Partner", logoText: "XLRI" },
    { name: "SP Jain Institute", tag: "Global Partner", logoText: "SP JAIN" },
    { name: "E&ICT Academy", tag: "Tech Partner", logoText: "E&ICT ACADEMY" },
    { name: "IIT Roorkee", tag: "Research Partner", logoText: "IIT ROORKEE" },
  ];

  const enterpriseClients = [
    "TechCorp Global", "FinEdge Systems", "DataNexus Enterprise", "CloudScale Labs", "AstraHealth Tech", "Quantum Logic"
  ];

  return (
    <section className="py-12 bg-slate-950 border-y border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Trusted by Fortune 500 Leaders & Co-Certified by Premier Academic Institutions
        </p>
      </div>

      <div className="relative w-full overflow-hidden flex items-center py-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center space-x-12">
          {[...partners, ...partners, ...partners].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 transition-colors group cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                {item.logoText.slice(0, 2)}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">{item.name}</span>
                <span className="text-[10px] text-slate-500 font-medium">{item.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-6 flex flex-wrap items-center justify-center gap-6 opacity-70">
        {enterpriseClients.map((client, idx) => (
          <span key={idx} className="text-xs font-semibold text-slate-400 tracking-wider hover:text-slate-200 transition-colors">
            • {client}
          </span>
        ))}
      </div>
    </section>
  );
}
