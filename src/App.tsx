
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Diseases from "./pages/Diseases";
import Medications from "./pages/Medications";
import Viruses from "./pages/Viruses";
import InfectiousDisease from "./pages/InfectiousDisease";
import Details from "./pages/Details";
import NotFound from "./pages/NotFound";
import SymptomChecker from "./pages/SymptomChecker";
import ChatAssistant from "./pages/ChatAssistant";
import HealthTools from "./pages/HealthTools";
import HealthNews from "./pages/HealthNews";
import MedicalReportReader from "./pages/MedicalReportReader";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <BrowserRouter>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/diseases" element={<Diseases />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/viruses" element={<Viruses />} />
            <Route path="/infectious-diseases" element={<InfectiousDisease />} />
            <Route path="/details/:type/:id" element={<Details />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
            <Route path="/chat-assistant" element={<ChatAssistant />} />
            <Route path="/health-tools" element={<HealthTools />} />
            <Route path="/health-news" element={<HealthNews />} />
            <Route path="/report-reader" element={<MedicalReportReader />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </BrowserRouter>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
