"use client";

interface FooterProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center">
              <img
                src="/accredian-logo.svg"
                alt="Accredian Enterprise Logo"
                className="h-9 w-auto"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering organizations with outcome-driven executive education and precision workforce upskilling in Generative AI, Data Science, and Executive Leadership.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenModal("Footer Consultation")}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-xs border border-slate-800 transition-colors"
              >
                Talk to an Enterprise Advisor →
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Enterprise Solutions
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="#solutions" className="hover:text-white transition-colors">Precision Learning</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Skill Gap Diagnostic</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Cloud Sandboxes</a></li>
              <li><a href="#roi-metrics" className="hover:text-white transition-colors">ROI & Analytics</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Top Programs
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="#programs" className="hover:text-white transition-colors">Generative AI & LLMs</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Enterprise Data Science</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">AI Product Management</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Executive Tech Leadership</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Contact Sales
            </div>
            <div className="text-sm space-y-2 text-slate-400">
              <p>Email: <a href="mailto:enterprise@accredian.com" className="text-blue-400 hover:underline">enterprise@accredian.com</a></p>
              <p>Support: +91 98765 43210</p>
              <p>Location: Gurugram • Bengaluru • Singapore</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security & Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
