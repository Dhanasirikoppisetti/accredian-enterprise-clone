"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PartnerLogos from "@/components/PartnerLogos";
import SolutionsSection from "@/components/SolutionsSection";
import ProgramCatalog from "@/components/ProgramCatalog";
import EnterpriseFeatures from "@/components/EnterpriseFeatures";
import RoiMetrics from "@/components/RoiMetrics";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import LeadFormModal from "@/components/LeadFormModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);

  const handleOpenModal = (programTitle?: string) => {
    setSelectedProgram(programTitle);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProgram(undefined);
  };

  return (
    <main className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar onOpenModal={handleOpenModal} />
      <HeroSection onOpenModal={handleOpenModal} />
      <PartnerLogos />
      <SolutionsSection onOpenModal={handleOpenModal} />
      <ProgramCatalog onOpenModal={handleOpenModal} />
      <EnterpriseFeatures onOpenModal={handleOpenModal} />
      <RoiMetrics onOpenModal={handleOpenModal} />
      <Testimonials />
      <FAQSection />
      <Footer onOpenModal={handleOpenModal} />
      <LeadFormModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        defaultProgram={selectedProgram}
      />
    </main>
  );
}
