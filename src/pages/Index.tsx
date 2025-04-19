
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import SplineAnimation from "@/components/home/SplineAnimation";
import MedicalChatbot from "@/components/chatbot/MedicalChatbot";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import HealthToolsSection from "@/components/home/HealthToolsSection";
import NewsAndTipsSection from "@/components/home/NewsAndTipsSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import CallToAction from "@/components/home/CallToAction";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { t } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <HealthToolsSection />
        
        {/* Medical Illustration Section */}
        <section className="py-12 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-1/2 animate-fade-in">
                <h2 className="text-3xl font-bold mb-4 text-medico-800">{t("healthCompanion")}</h2>
                <p className="text-gray-600 mb-6">{t("companionDescription")}</p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>{t("expertReviewed")}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>{t("interactiveChecker")}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>{t("medicalDatabase")}</span>
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <SplineAnimation />
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-12 right-0 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
          <div className="absolute bottom-12 left-0 w-80 h-80 bg-green-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
        </section>
        
        <Categories />
        <NewsAndTipsSection />
        <FeaturedSection />
        <CallToAction />
      </main>
      
      <MedicalChatbot />
      <Footer />
    </div>
  );
};

export default Index;
