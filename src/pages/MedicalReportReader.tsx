
import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MedicalReportTool from "@/components/report-reader/MedicalReportTool";
import { useLanguage } from "@/contexts/LanguageContext";

const MedicalReportReader = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center text-medico-800">
              {t("reportReaderTitle") || "Medical Report Reader"}
            </h1>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
              {t("reportReaderDescription") || "Upload your medical reports for AI analysis and explanation using Google's Gemini technology."}
            </p>
            
            <MedicalReportTool />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default MedicalReportReader;
