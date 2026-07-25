"use client";

import { useState, useEffect } from "react";

interface NavbarProps {
  onOpenModal: (programTitle?: string) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-900/90 backdrop-blur-md shadow-lg py-3 border-b border-slate-800"
          : "bg-slate-900 py-4 border-b border-slate-800/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <img
              src="/accredian-logo.svg"
              alt="Accredian Enterprise Logo"
              className="h-10 w-auto group-hover:scale-105 transition-transform"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#solutions" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Solutions</a>
            <a href="#programs" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Programs</a>
            <a href="#why-accredian" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Why Enterprise</a>
            <a href="#roi-metrics" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">ROI & Impact</a>
            <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">FAQ</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onOpenModal()}
              className="text-sm font-semibold text-slate-200 hover:text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              Contact Sales
            </button>
            <button
              onClick={() => onOpenModal("Enterprise Consultation")}
              className="relative inline-flex items-center justify-center p-0.5 text-sm font-semibold text-white rounded-xl group bg-gradient-to-br from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 rounded-[10px] bg-blue-600 group-hover:bg-opacity-0 font-bold">
                Book a Demo
              </span>
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-4 pb-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-3">
            <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white py-1">Solutions</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white py-1">Programs</a>
            <a href="#why-accredian" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white py-1">Why Enterprise</a>
            <a href="#roi-metrics" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white py-1">ROI & Impact</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-white py-1">FAQ</a>
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenModal("Enterprise Consultation"); }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-center shadow-lg"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
