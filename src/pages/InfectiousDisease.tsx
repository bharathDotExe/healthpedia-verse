
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/infectious-disease/PageHeader";
import SearchResults from "@/components/infectious-disease/SearchResults";
import { infectiousDiseases } from "@/models/infectious-disease";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

const InfectiousDisease = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get("search") || "";
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filteredDiseases, setFilteredDiseases] = useState(infectiousDiseases);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialSearch) {
      handleSearch(initialSearch);
    }
  }, [initialSearch]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    if (!query.trim()) {
      setFilteredDiseases(infectiousDiseases);
      setIsSearching(false);
      return;
    }

    try {
      // First, search in local data
      const localResults = infectiousDiseases.filter(disease => 
        disease.name.toLowerCase().includes(query.toLowerCase()) ||
        disease.description.toLowerCase().includes(query.toLowerCase()) ||
        disease.symptoms.some(symptom => symptom.toLowerCase().includes(query.toLowerCase()))
      );

      // If we have local results, show them
      if (localResults.length > 0) {
        setFilteredDiseases(localResults);
        setIsSearching(false);
        return;
      }

      // If no local results, search using AI
      console.log('No local results, searching with AI for:', query);
      
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/search-medical-info`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch medical information');
      }

      const medicalInfo = await response.json();
      
      // Convert AI response to infectious disease format
      const aiResult = {
        id: `ai-${Date.now()}`,
        name: medicalInfo.name || query,
        description: medicalInfo.description || 'Information gathered from online medical sources.',
        category: medicalInfo.category || 'viral' as "bacterial" | "viral" | "fungal" | "parasitic",
        symptoms: medicalInfo.symptoms || [],
        transmission: medicalInfo.transmission || medicalInfo.causes || [],
        prevention: medicalInfo.prevention || medicalInfo.precautions || [],
        treatment: medicalInfo.treatment || 'Consult a healthcare professional for proper treatment.',
      };

      setFilteredDiseases([aiResult]);
      
      toast({
        title: "Information Found",
        description: `Found information about ${medicalInfo.name} from online sources.`,
      });
    } catch (error) {
      console.error('Error searching medical information:', error);
      toast({
        title: "Search Failed",
        description: error instanceof Error ? error.message : "Failed to search for medical information",
        variant: "destructive",
      });
      setFilteredDiseases([]);
    } finally {
      // Update URL without refreshing
      const newUrl = query ? `?search=${encodeURIComponent(query)}` : "";
      window.history.pushState({}, "", `${window.location.pathname}${newUrl}`);
      setIsSearching(false);
    }
  };

  const resetSearch = () => handleSearch("");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <PageHeader onSearch={handleSearch} />
        
        {/* Infectious Diseases List */}
        <section className="py-12">
          <SearchResults 
            searchQuery={searchQuery}
            isSearching={isSearching}
            filteredDiseases={filteredDiseases}
            resetSearch={resetSearch}
          />
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default InfectiousDisease;
