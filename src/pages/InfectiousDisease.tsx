
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/infectious-disease/PageHeader";
import SearchResults from "@/components/infectious-disease/SearchResults";
import { infectiousDiseases } from "@/models/infectious-disease";
import { useLanguage } from "@/contexts/LanguageContext";

const InfectiousDisease = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get("search") || "";
  const { t } = useLanguage();
  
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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    if (!query.trim()) {
      setFilteredDiseases(infectiousDiseases);
      setIsSearching(false);
      return;
    }

    // Simple search implementation - would be better to use the searchMedicalData function
    // but we'd need to update it to include infectious diseases
    const results = infectiousDiseases.filter(disease => 
      disease.name.toLowerCase().includes(query.toLowerCase()) ||
      disease.description.toLowerCase().includes(query.toLowerCase()) ||
      disease.symptoms.some(symptom => symptom.toLowerCase().includes(query.toLowerCase()))
    );
    
    setFilteredDiseases(results);
    
    // Update URL without refreshing
    const newUrl = query ? `?search=${encodeURIComponent(query)}` : "";
    window.history.pushState({}, "", `${window.location.pathname}${newUrl}`);
    
    setTimeout(() => {
      setIsSearching(false);
    }, 500);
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
